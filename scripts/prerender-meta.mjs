/**
 * Bakes per-route <title>, description, Open Graph, Twitter, canonical and
 * hreflang into real HTML files, so crawlers that do not run JavaScript get
 * the right metadata for the page they asked for.
 *
 * Without this, every URL served index.html's single generic title. Google
 * renders JS and would eventually see the real tags, but Facebook, WhatsApp
 * and LinkedIn scrapers do not render — so every shared link, whatever the
 * page, previewed as the homepage.
 *
 *   node scripts/prerender-meta.mjs        (run after `vite build`)
 *
 * Writes dist/public/<route>.html. Each of those paths needs an explicit
 * rewrite in vercel.json pointing at it — run scripts/sync-vercel-rewrites.mjs
 * after adding a route, or the new page silently keeps serving the generic
 * shell. Do NOT reach for "cleanUrls": true to avoid that: it does map clean
 * URLs to .html files, but it also stops the SPA catch-all from matching paths
 * with no file, which 404'd /industries, /case-studies and every article page
 * in production.
 *
 * React hydrates on top of these files and sets the same values again, so the
 * served HTML and the rendered page cannot disagree.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { extractArticles } from "./lib/extract-articles.mjs";
import { LANDING, AR_LINKS, EN_LINKS } from "./lib/seo-landing.mjs";

// Hydrated page bodies captured by scripts/capture-bodies.mjs. Missing or stale
// entries are not fatal: a route without one falls back to its title,
// description and link list, which is what every route used to get.
const CAPTURED = (() => {
  const f = path.join("scripts", "lib", "captured-bodies.json");
  if (!fs.existsSync(f)) {
    console.warn("  captured-bodies.json missing — run: node scripts/capture-bodies.mjs");
    return {};
  }
  return JSON.parse(fs.readFileSync(f, "utf8"));
})();

const DIST = path.join("dist", "public");
const SHELL = path.join(DIST, "index.html");

if (!fs.existsSync(SHELL)) {
  console.error(`${SHELL} not found — run "vite build" first.`);
  process.exit(1);
}

// The route map is TypeScript with a "@" alias, so transpile it to something
// Node can import rather than duplicating the metadata in this script.
const bundlePath = path.join("dist", ".routeMeta.mjs");
await build({
  entryPoints: [path.join("client", "src", "data", "routeMeta.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: bundlePath,
  logLevel: "error",
  alias: { "@": path.resolve("client", "src") },
});

// pathToFileURL, because a bare Windows path ("C:\...") is not a valid ESM specifier.
const bundleUrl = `${pathToFileURL(path.resolve(bundlePath)).href}?v=${Date.now()}`;
const { buildRouteMeta } = await import(bundleUrl);
const routes = buildRouteMeta();

// The shell's Organization graph is hand-written HTML and had drifted from
// utils/seo.ts, which the app itself uses: it was missing the street address and
// publishing a facebook.com/foxsystemstech URL that answers 400. seo.ts owns
// both now, and the shell is rewritten from it on every build.
const seoBundle = path.join("dist", ".seo.mjs");
await build({
  entryPoints: [path.join("client", "src", "utils", "seo.ts")],
  bundle: true, format: "esm", platform: "node", outfile: seoBundle, logLevel: "error",
  alias: { "@": path.resolve("client", "src") },
  external: ["react"],
});
const { SOCIAL_PROFILES, POSTAL_ADDRESS } = await import(
  `${pathToFileURL(path.resolve(seoBundle)).href}?v=${Date.now()}`
);

/**
 * The FAQs on the solution, tool and comparison pages are already structured
 * data in client/src/data. Reading them here means an FAQPage block on every
 * page that shows an FAQ, without a second copy of the questions to maintain.
 */
async function loadData(file, name) {
  const out = path.join("dist", `.data-${name}.mjs`);
  await build({
    entryPoints: [path.join("client", "src", "data", file)],
    bundle: true, format: "esm", platform: "node", outfile: out, logLevel: "error",
    alias: { "@": path.resolve("client", "src") },
    external: ["react", "react-dom"],
  });
  const mod = await import(`${pathToFileURL(path.resolve(out)).href}?v=${Date.now()}`);
  return mod[name] || {};
}
const [SOLUTIONS, TOOLS, COMPARISONS] = await Promise.all([
  loadData("solutions.ts", "SOLUTIONS"),
  loadData("tools.ts", "TOOLS"),
  loadData("comparisons.ts", "COMPARISONS"),
]);

/** The faqs array for a route, from whichever dataset owns that route shape. */
function faqsFor(route, cfg) {
  const lang = cfg.language === "ar" ? "ar" : "en";
  const m = route.replace(/^\/ar/, "").match(/^\/(solutions|tools|compare)\/([^/]+)$/);
  if (!m) return null;
  const set = m[1] === "solutions" ? SOLUTIONS : m[1] === "tools" ? TOOLS : COMPARISONS;
  const faqs = set?.[m[2]]?.[lang]?.faqs;
  return Array.isArray(faqs) && faqs.length ? faqs : null;
}

// Article pages keep their metadata inside ArticleDetail.tsx next to the body
// content, so it is read from there rather than duplicated into routeMeta.ts.
const { count: articleCount, articles } = extractArticles();
/** route -> the article itself, so rootBody can emit the real body HTML. */
const articleByRoute = {};
for (const a of articles) {
  const prefix = a.language === "ar" ? "/ar" : "";
  const route = `${prefix}/articles/${a.id}`;
  articleByRoute[route] = a;
  const branded = `${a.title} | Fox Systems`;
  routes[route] = {
    // Matches ArticleDetail's rule: only append the brand when it still fits
    // in the ~60 characters Google shows.
    title: branded.length <= 60 ? branded : a.title,
    description: a.subtitle,
    keywords: `${a.category}, Fox Systems, CRM Egypt, IT Egypt, ${a.title}`,
    ogTitle: a.title,
    ogDescription: a.subtitle,
    ogImage: a.image,
    canonicalUrl: `https://foxsystemstech.com${route}`,
    language: a.language,
    ogType: "article",
    publishedTime: a.date,
  };
}
console.log(`  (+${articleCount} articles x2 languages from ArticleDetail.tsx)\n`);

let shell = fs.readFileSync(SHELL, "utf8");
shell = shell.replace(
  /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
  (m, open, body, close) => {
    const data = JSON.parse(body);
    const org = data["@graph"]?.find(n => String(n["@type"]).includes("Organization"));
    if (!org) return m;
    org.sameAs = SOCIAL_PROFILES;
    org.address = POSTAL_ADDRESS;
    console.log(`  organization: ${SOCIAL_PROFILES.length} sameAs, address from seo.ts`);
    return open + JSON.stringify(data) + close;
  },
);

const esc = s =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replace a meta tag's content, or append the tag if the shell lacks it. */
function setMeta(html, attr, name, content) {
  const re = new RegExp(`(<meta\\s+${attr}=["']${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["'][^>]*content=["'])[^"']*(["'])`, "i");
  if (re.test(html)) return html.replace(re, `$1${esc(content)}$2`);
  return html.replace("</head>", `    <meta ${attr}="${name}" content="${esc(content)}" />\n  </head>`);
}

function hreflangFor(pathname) {
  const enPath = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  const en = `https://foxsystemstech.com${enPath}`;
  const ar = `https://foxsystemstech.com${enPath === "/" ? "/ar" : `/ar${enPath}`}`;
  return [
    `<link rel="alternate" hreflang="en" href="${en}" />`,
    `<link rel="alternate" hreflang="ar" href="${ar}" />`,
    `<link rel="alternate" hreflang="x-default" href="${en}" />`,
  ].join("\n    ");
}

/**
 * Static body for <div id="root">: the route's own <h1>, its description and
 * links to the buyer pages, plus long copy and an FAQPage schema where
 * seo-landing.mjs has it. Without this every URL served an empty root and the
 * shell's <noscript> "Fox Systems" heading, so Google's first pass saw the
 * same h1 on all 150 pages. createRoot() replaces it on mount.
 */
function rootBody(route, cfg) {
  const ar = cfg.language === "ar";

  // Article routes carry their own body, so serve that rather than a title and
  // a list of links. This is the whole text of the article, which is what an
  // engine that does not run JavaScript was previously missing.
  const article = articleByRoute[route];
  if (article) {
    const meta = ar
      ? `${esc(article.author)} &middot; ${esc(article.date)}`
      : `${esc(article.author)} &middot; ${esc(article.date)}`;
    const links = (ar ? AR_LINKS : EN_LINKS).slice(0, 6);
    return wrap(
      `<article><h1>${esc(article.title)}</h1>` +
        `<p><em>${esc(article.subtitle)}</em></p>` +
        `<p>${meta}</p>` +
        article.content +
        `</article>` +
        `<nav><h2>${ar ? "مواضيع أخرى" : "More from Fox Systems"}</h2><ul>` +
        links.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join("") +
        `</ul></nav>`,
      ar,
    );
  }

  // The real page, as the browser renders it. Beats anything synthesised from
  // a title and a description, so it wins wherever it exists.
  const snapshot = CAPTURED[route];
  if (snapshot) return wrap(snapshot, ar);

  const page = LANDING[route];
  const h1 = page?.h1 ?? cfg.title.split(" | ")[0];
  const parts = [`<h1>${esc(h1)}</h1>`, `<p>${esc(page?.intro ?? cfg.description)}</p>`];
  for (const s of page?.sections ?? []) {
    parts.push(`<h2>${esc(s.h2)}</h2>`);
    if (s.items) parts.push(`<ul>${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`);
    if (s.text) parts.push(`<p>${esc(s.text)}</p>`);
  }
  if (page?.faq) {
    parts.push(`<h2>${ar ? "أسئلة شائعة" : "FAQ"}</h2>`);
    for (const [q, a] of page.faq) parts.push(`<h3>${esc(q)}</h3><p>${esc(a)}</p>`);
  }
  const links = (ar ? AR_LINKS : EN_LINKS).filter(([href]) => href !== route);
  parts.push(`<nav><ul>${links.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join("")}</ul></nav>`);
  return wrap(parts.join(""), ar);
}

/**
 * One container for every prerendered body, so the two branches cannot drift,
 * and the hosting credit lands exactly once on each page. That credit is
 * React-only in the footer, so a crawler that does not render never saw it.
 */
function wrap(inner, ar) {
  const hosting = ar ? "الاستضافة من" : "Servers by";
  const readWhy = ar ? "اقرأ المقال" : "Read why";
  const post = `${ar ? "/ar" : ""}/articles/vps-hosting-voip-pbx-servers`;
  const credit = `<p>${hosting} <a href="https://phantomvps.com" rel="noopener">PhantomVPS</a> &mdash; <a href="${post}">${readWhy}</a></p>`;
  return `<div style="max-width:760px;margin:0 auto;padding:32px 20px;font:16px/1.7 system-ui,sans-serif">${inner}${credit}</div>`;
}

const ORIGIN = "https://foxsystemstech.com";

const ldjson = data =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

/**
 * Per-page schema. Every route used to ship the same Organization + WebSite
 * graph from the shell, so nothing told an engine that an article was an
 * article or that a calculator was a tool.
 */
function pageSchemas(route, cfg) {
  const ar = cfg.language === "ar";
  const out = [];
  const article = articleByRoute[route];

  if (article) {
    out.push(
      ldjson({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.subtitle,
        image: article.image,
        datePublished: article.date,
        dateModified: article.date,
        inLanguage: cfg.language,
        articleSection: article.category || undefined,
        author: { "@type": "Organization", name: "Fox Systems", url: ORIGIN },
        publisher: {
          "@type": "Organization",
          name: "Fox Systems",
          url: ORIGIN,
          logo: { "@type": "ImageObject", url: `${ORIGIN}/logo.jpg` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": cfg.canonicalUrl },
      }),
    );
  } else if (/^(\/ar)?\/solutions\//.test(route)) {
    out.push(
      ldjson({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: cfg.ogTitle || cfg.title,
        description: cfg.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        inLanguage: cfg.language,
        url: cfg.canonicalUrl,
        image: cfg.ogImage,
        availableOnDevice: "Desktop, tablet and mobile",
        provider: { "@type": "Organization", name: "Fox Systems", url: ORIGIN },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "EGP",
          url: `${ar ? "/ar" : ""}/pricing`.replace(/^/, ORIGIN),
          description: ar
            ? "اشتراك شهري للفريق بالكامل، لا لكل مستخدم. تجربة حقيقية 3 أيام."
            : "Flat monthly fee for the whole team rather than per seat. Three-day live trial.",
        },
      }),
    );
  } else if (/^(\/ar)?\/tools\/[^/]+$/.test(route)) {
    out.push(
      ldjson({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: cfg.ogTitle || cfg.title,
        description: cfg.description,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web browser",
        browserRequirements: "Requires JavaScript",
        inLanguage: cfg.language,
        url: cfg.canonicalUrl,
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EGP" },
        provider: { "@type": "Organization", name: "Fox Systems", url: ORIGIN },
      }),
    );
  }

  const crumbs = breadcrumbs(route, cfg);
  if (crumbs) out.push(crumbs);
  return out.join("\n    ");
}

/** BreadcrumbList from the path itself; nothing for the two home pages. */
function breadcrumbs(route, cfg) {
  const ar = cfg.language === "ar";
  const bare = route.replace(/^\/ar/, "") || "/";
  if (bare === "/") return "";
  const segments = bare.split("/").filter(Boolean);
  const label = seg =>
    (articleByRoute[route] && seg === segments[segments.length - 1]
      ? articleByRoute[route].title
      : seg.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()));
  const items = [{ name: ar ? "الرئيسية" : "Home", item: `${ORIGIN}${ar ? "/ar" : "/"}` }];
  let acc = "";
  for (const seg of segments) {
    acc += `/${seg}`;
    items.push({ name: label(seg), item: `${ORIGIN}${ar ? "/ar" : ""}${acc}` });
  }
  return ldjson({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.name,
      item: x.item,
    })),
  });
}

function faqSchema(route, cfg) {
  // seo-landing.mjs keeps its pairs as [q, a]; the data modules use {q, a}.
  const landing = LANDING[route]?.faq?.map(([q, a]) => ({ q, a }));
  const pairs = landing || faqsFor(route, cfg);
  if (!pairs) return "";
  return ldjson({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pairs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  });
}

let written = 0;
for (const [route, cfg] of Object.entries(routes)) {
  let html = shell;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(cfg.title)}</title>`);
  html = setMeta(html, "name", "description", cfg.description);
  html = setMeta(html, "name", "keywords", cfg.keywords);
  html = setMeta(html, "property", "og:title", cfg.ogTitle);
  html = setMeta(html, "property", "og:description", cfg.ogDescription);
  html = setMeta(html, "property", "og:image", cfg.ogImage);
  html = setMeta(html, "property", "og:url", cfg.canonicalUrl);
  html = setMeta(html, "property", "og:locale", cfg.language === "ar" ? "ar_EG" : "en_US");
  html = setMeta(html, "property", "og:type", cfg.ogType ?? "website");
  if (cfg.ogType === "article" && cfg.publishedTime) {
    html = setMeta(html, "property", "article:published_time", cfg.publishedTime);
  }
  html = setMeta(html, "name", "twitter:title", cfg.ogTitle);
  html = setMeta(html, "name", "twitter:description", cfg.ogDescription);
  html = setMeta(html, "name", "twitter:image", cfg.ogImage);

  // Canonical
  if (/<link\s+rel=["']canonical["'][^>]*>/i.test(html)) {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${cfg.canonicalUrl}" />`);
  } else {
    html = html.replace("</head>", `    <link rel="canonical" href="${cfg.canonicalUrl}" />\n  </head>`);
  }

  // Replace the shell's static hreflang pair with this route's.
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/gi, "");
  html = html.replace("</head>", `    ${hreflangFor(route)}\n  </head>`);

  // lang/dir so a non-rendering reader sees the right direction too.
  html = html.replace(/<html[^>]*>/i, `<html lang="${cfg.language}" dir="${cfg.language === "ar" ? "rtl" : "ltr"}">`);

  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${rootBody(route, cfg)}</div>`);
  // The <noscript> fallback keeps its contact links but must not add a second, generic h1.
  html = html.replace(/(<noscript>[\s\S]*?)<h1([^>]*)>([\s\S]*?)<\/h1>/, "$1<p$2>$3</p>");
  const faq = faqSchema(route, cfg);
  if (faq) html = html.replace("</head>", `    ${faq}\n  </head>`);
  const schemas = pageSchemas(route, cfg);
  if (schemas) html = html.replace("</head>", `    ${schemas}\n  </head>`);

  const out = route === "/" ? SHELL : path.join(DIST, `${route.replace(/^\//, "")}.html`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  written++;
  console.log(`  ${route.padEnd(34)} ${cfg.title.slice(0, 52)}`);
}

fs.rmSync(bundlePath, { force: true });
console.log(`\n${written} routes prerendered into ${DIST}`);
