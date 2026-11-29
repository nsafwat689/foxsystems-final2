/**
 * Regenerates vercel.json's rewrites so each prerendered route maps to its own
 * .html file, with the SPA catch-all last.
 *
 *   node scripts/sync-vercel-rewrites.mjs     (run after changing routeMeta.ts)
 *
 * Why not "cleanUrls": true — it does map /solutions/medical-crm to
 * solutions/medical-crm.html, but it also stops the SPA catch-all from
 * matching paths that have no file, which 404'd /industries, /case-studies,
 * /resources/it-guide and every article page in production. Explicit rewrites
 * only affect the routes named here; everything else still falls through to
 * the catch-all exactly as before.
 *
 * vercel.json is read before the build runs, so this cannot be generated
 * during the build — the output is committed.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { extractArticles } from "./lib/extract-articles.mjs";

const CONFIG = "vercel.json";
// Missing /assets files get an uncacheable 404 (see api/missing-asset.ts).
const MISSING_ASSET = { source: "/assets/:path*", destination: "/api/missing-asset" };
// /admin/leads is a real router path with nothing prerendered for it.
const ADMIN = { source: "/admin/leads", destination: "/index.html" };
/**
 * Shape fallbacks, after the explicit routes. There is deliberately NO blanket
 * catch-all any more: one meant every wrong URL answered 200 with the home page,
 * which Google reads as a thin duplicate. These keep a newly added article or
 * case study rendering if it ships before this script is rerun, while anything
 * outside the shapes gets a real 404 from public/404.html.
 */
const SHAPES = ["articles", "case-studies", "compare", "services", "solutions", "tools"]
  .flatMap(seg => ["", "/ar"].map(pre => ({ source: `${pre}/${seg}/:slug`, destination: "/index.html" })));

const bundlePath = path.join("dist", ".routeMeta.sync.mjs");
fs.mkdirSync("dist", { recursive: true });
await build({
  entryPoints: [path.join("client", "src", "data", "routeMeta.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: bundlePath,
  logLevel: "error",
  alias: { "@": path.resolve("client", "src") },
});

const { buildRouteMeta } = await import(`${pathToFileURL(path.resolve(bundlePath)).href}?v=${Date.now()}`);
fs.rmSync(bundlePath, { force: true });

// Article routes come from ArticleDetail.tsx, the same source the prerender
// reads, so the two cannot list different routes.
const { articles } = extractArticles();
const articleRoutes = articles.map(a => `${a.language === "ar" ? "/ar" : ""}/articles/${a.id}`);

const routes = [...Object.keys(buildRouteMeta()), ...articleRoutes]
  .filter(r => r !== "/") // "/" is index.html already
  .sort();

const config = JSON.parse(fs.readFileSync(CONFIG, "utf8"));
config.rewrites = [
  ...routes.map(r => ({ source: r, destination: `${r}.html` })),
  MISSING_ASSET,
  ADMIN,
  ...SHAPES,
];
fs.writeFileSync(CONFIG, `${JSON.stringify(config, null, 2)}\n`);

console.log(`${routes.length} route rewrites + ${SHAPES.length} shape fallbacks written to ${CONFIG}`);
for (const r of routes) console.log(`  ${r}`);
