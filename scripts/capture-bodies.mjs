/**
 * Captures the hydrated body of every non-article route into
 * scripts/lib/captured-bodies.json, which prerender-meta.mjs then writes into
 * <div id="root"> so a crawler that does not run JavaScript reads the real page.
 *
 *   node scripts/capture-bodies.mjs            (after changing page copy)
 *
 * Why a committed snapshot and not a build step: this needs a browser, and
 * putting a Chromium download inside the Vercel build to gain a few hundred
 * words is a bad trade against the deploy breaking. Articles are not captured
 * here — they come straight out of ArticleDetail.tsx on every build, so they
 * can never go stale.
 *
 * Run it after real copy changes on a page. Nothing breaks if it is not rerun:
 * the prerender falls back to the route's title and description.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync, spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const DIST = path.join("dist", "public");
const OUT = path.join("scripts", "lib", "captured-bodies.json");
const PORT = 5231;
const CHROME = process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

if (!fs.existsSync(path.join(DIST, "index.html"))) {
  console.error(`${DIST}/index.html not found — run "vite build" first.`);
  process.exit(1);
}
if (!fs.existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH.`);
  process.exit(1);
}

// Serve dist the way Vercel does: /pricing -> pricing.html, unknown -> index.html.
const server = `
import os, sys, http.server, socketserver
ROOT = sys.argv[1]; PORT = int(sys.argv[2])
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        p = p.split('?')[0].split('#')[0].lstrip('/')
        for c in (p, p + '.html', os.path.join(p, 'index.html')):
            if c and os.path.isfile(os.path.join(ROOT, c)):
                return os.path.join(ROOT, c)
        return os.path.join(ROOT, 'index.html')
    def log_message(self, *a): pass
socketserver.TCPServer.allow_reuse_address = True
socketserver.TCPServer(("127.0.0.1", PORT), H).serve_forever()
`;
const serverFile = path.join("dist", ".capture-server.py");
fs.writeFileSync(serverFile, server);
const proc = spawn("python3", [serverFile, path.resolve(DIST), String(PORT)], { stdio: "ignore" });
const stop = () => { try { proc.kill(); } catch {} try { fs.rmSync(serverFile, { force: true }); } catch {} };
process.on("exit", stop);

await new Promise(r => setTimeout(r, 1200));

const bundlePath = path.join("dist", ".routeMetaCapture.mjs");
await build({
  entryPoints: [path.join("client", "src", "data", "routeMeta.ts")],
  bundle: true, format: "esm", platform: "node", outfile: bundlePath, logLevel: "error",
  alias: { "@": path.resolve("client", "src") },
});
const { buildRouteMeta } = await import(`${pathToFileURL(path.resolve(bundlePath)).href}?v=${Date.now()}`);
const routes = Object.keys(buildRouteMeta()).filter(r => !/\/articles\/[^/]+$/.test(r));

/** Keep the text-bearing elements and internal links; drop chrome and attributes. */
function clean(html) {
  let h = html;
  for (const tag of ["script", "style", "svg", "noscript", "header", "footer", "nav", "button", "select", "form", "iframe"]) {
    h = h.replace(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`, "gi"), " ");
  }
  h = h.replace(/<(img|input|source|link|meta|br|hr)\b[^>]*>/gi, " ");
  // Unwrap everything that is not a tag we keep.
  const keep = /^(h1|h2|h3|h4|p|ul|ol|li|table|thead|tbody|tr|th|td|strong|em|a)$/i;
  h = h.replace(/<\/?([a-zA-Z][\w-]*)\b([^>]*)>/g, (m, tag, attrs) => {
    if (!keep.test(tag)) return " ";
    if (m.startsWith("</")) return `</${tag.toLowerCase()}>`;
    if (tag.toLowerCase() === "a") {
      const href = /href\s*=\s*"([^"]*)"/i.exec(attrs)?.[1] || "";
      if (!href || /^(javascript:|#)/i.test(href)) return " ";
      const ext = /^https?:\/\//i.test(href) && !/foxsystemstech\.com/i.test(href);
      return `<a href="${href}"${ext ? ' rel="noopener"' : ""}>`;
    }
    return `<${tag.toLowerCase()}>`;
  });
  h = h.replace(/[ \t\r\n]+/g, " ").replace(/>\s+</g, "><").trim();
  // Testimonial attributions keep the company and the role but drop the
  // person's name, so no individual is named in a file that ships to the web.
  h = h.replace(
    /(—|&mdash;)\s*(?:Dr\.|Eng\.|Mr\.|Ms\.)?\s*[A-Z][a-z]+(?:\s+[A-Z][a-zA-Z'-]+){1,3}\s*,\s*/g,
    "$1 ",
  );
  // Arabic attributions use the Arabic comma (U+060C), which the rule above
  // does not match, and the name is in Arabic script. A job title has to follow
  // the comma or this would also eat ordinary phrases that happen to sit after
  // an em dash, e.g. "— السرعة نفسها في الاتجاهين،".
  h = h.replace(
    /(—|&mdash;)\s*(?:د\.|م\.|أ\.)?\s*[\u0621-\u064A]+(?:\s+[\u0621-\u064A]+){0,3}\s*،\s*(?=(?:مدير|المدير|الرئيس|رئيس|مسؤول|مالك|مؤسس|مهندس|استشاري|نائب)(?=$|\s|[،.,—–-]))/g,
    "$1 ",
  );
  // The home page testimonial cards put the name in its own node, as a lone
  // initial then "First Last" then the role, so the em-dash rule misses them.
  h = h.replace(
    /(^|>|\s)[A-Z]\s+(?:Dr\.|Eng\.)?\s*[A-Z][a-z]+(?:\s+[A-Z][a-zA-Z'-]+){1,2}\s+(?=(?:Director|Manager|CEO|CTO|CIO|Head|Officer|Owner|Founder)\b|(?:مدير|الرئيس|رئيس)(?=$|\s|[،.,—–-]))/g,
    "$1",
  );
  // Drop empty containers left behind by the unwrapping.
  for (let i = 0; i < 4; i++) h = h.replace(/<(p|li|ul|ol|strong|em|h[1-4]|td|th|tr)>\s*<\/\1>/g, "");
  return h;
}

/**
 * The inner HTML of <div id="root">, found by counting div depth. A regex to
 * the last </div> cannot work: the shell keeps a <noscript> block after the
 * root, and a lazy match stops at the first nested close.
 */
function rootInner(dom) {
  const open = dom.indexOf('<div id="root">');
  if (open === -1) return "";
  const start = open + '<div id="root">'.length;
  const re = /<div\b|<\/div>/gi;
  re.lastIndex = start;
  let depth = 1, m;
  while ((m = re.exec(dom))) {
    depth += m[0].toLowerCase() === "</div>" ? -1 : 1;
    if (depth === 0) return dom.slice(start, m.index);
  }
  return "";
}

const captured = {};
let done = 0, thin = 0;
for (const route of routes) {
  const url = `http://127.0.0.1:${PORT}${route}`;
  const res = spawnSync(CHROME, [
    "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--user-data-dir=/tmp/fox-capture-profile",
    "--virtual-time-budget=9000", "--dump-dom", url,
  ], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 45000 });
  const dom = res.stdout || "";
  const body = clean(rootInner(dom));
  const words = body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  if (words >= 60) captured[route] = body;
  else { thin++; console.log(`  thin, skipped: ${route} (${words} words)`); }
  done++;
  if (done % 25 === 0) console.log(`  ${done}/${routes.length}`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(captured, null, 0));
const kb = (fs.statSync(OUT).size / 1024).toFixed(0);
console.log(`\ncaptured ${Object.keys(captured).length} of ${routes.length} routes (${thin} too thin to use) -> ${OUT} (${kb} KB)`);
stop();
