/**
 * Builds client/public/llms.txt from the header below plus the live article
 * list in ArticleDetail.tsx, in both languages.
 *
 *   node scripts/generate-llms.mjs
 *
 * Hand-maintaining the guides section went stale within a week of being
 * written, which is why the article list is generated and not typed.
 * Runs before `vite build` in vercel.json.
 */
import fs from "node:fs";
import path from "node:path";
import { readArticles } from "./generate-rss.mjs";

const ORIGIN = "https://foxsystemstech.com";
const SRC = path.join("client", "src", "pages", "ArticleDetail.tsx");
const OUT = path.join("client", "public", "llms.txt");
const OUT_FULL = path.join("client", "public", "llms-full.txt");

const PRODUCTS = [
  ["finance-crm", "Fox Finance — banking, lending and accounting",
   "deposit accounts and teller, financing from application and credit check through collections and provisions, loan servicing, AML, a borrower and depositor portal, branches, portfolio and regulatory reports, double-entry accounting, receivables and payables, bank reconciliation, Egyptian ETA e-invoicing, expenses, fixed assets, budgets, VAT returns and an AI finance assistant",
   "التمويل والإقراض والحسابات: حسابات الإيداع والصراف، ودورة التمويل من الطلب والتقييم إلى التحصيل والمخصصات، والامتثال، وبوابة العملاء، والفروع، والتقارير الرقابية، والقيد المزدوج، والفاتورة الإلكترونية المصرية، والضرائب"],
  ["hr-crm", "Fox HR — HR, attendance and payroll",
   "payroll for Egypt, Saudi Arabia and Kuwait with dated legal rules, leave by law, fingerprint machines, documents, recruitment and performance",
   "الموارد البشرية والحضور والمرتبات لمصر والسعودية والكويت، بقواعد قانونية مؤرخة، وإجازات بحسب القانون، وأجهزة البصمة، والتوظيف وتقييم الأداء"],
  ["real-estate-crm", "Fox Real Estate CRM",
   "leads, properties, deals, instalment plans and commissions for brokers and developers",
   "العملاء المحتملون والوحدات والصفقات وخطط الأقساط والعمولات للوسطاء والمطورين"],
  ["medical-crm", "Fox Medical CRM",
   "GPS-verified visits, sample custody and orders for pharmaceutical field teams",
   "زيارات موثّقة بالموقع، وعهدة العينات، والأوامر، لفرق المبيعات الدوائية الميدانية"],
  ["pest-control-crm", "Fox Pest Control CRM",
   "scheduling, routes, service reports and QR-labelled bait stations",
   "الجدولة والمسارات وتقارير الخدمة والأجهزة الموسومة بكود QR"],
];

const TOOLS = [
  ["financing-calculator", "Financing calculator: flat vs reducing rate and true APR", "حاسبة التمويل: الفائدة الثابتة مقابل المتناقصة"],
  ["dbr-calculator", "Debt-burden ratio (DBR) calculator", "حاسبة نسبة عبء الدين"],
  ["deposit-calculator", "Deposit and certificate interest calculator", "حاسبة فوائد الشهادات والودائع"],
  ["depreciation-calculator", "Depreciation calculator", "حاسبة الإهلاك"],
  ["vat-calculator", "VAT and withholding calculator", "حاسبة القيمة المضافة والخصم تحت حساب الضريبة"],
  ["end-of-service-calculator", "End-of-service calculator", "حاسبة مكافأة نهاية الخدمة"],
  ["saudi-end-of-service-calculator", "Saudi End-of-Service Calculator (Labor Law Articles 84–88)", "حاسبة مكافأة نهاية الخدمة السعودية وفق نظام العمل (المواد 84–88)"],
];

function build(articles) {
  const L = [];
  L.push("# Fox Systems");
  L.push("");
  L.push("> Fox Systems (foxsystemstech.com) builds and runs business systems and provides IT services for companies in Egypt, Saudi Arabia and Kuwait. Trading since 2010, based in Cairo. Every product has an English and an Arabic version, a video tour and, for most, a self-service live demo that opens for three days without a sales call.");
  L.push("");
  L.push("> بالعربية: فوكس سيستمز شركة مقرها القاهرة تعمل منذ 2010، تبني وتشغّل أنظمة إدارة الأعمال وتقدّم خدمات تقنية المعلومات لشركات في مصر والسعودية والكويت. كل نظام له نسخة عربية وإنجليزية وجولة مصورة، ولمعظمها تجربة حقيقية تُفتح ثلاثة أيام دون التحدث إلى أحد.");
  L.push("");
  L.push("- Contact: +20 103 845 0546 (phone and WhatsApp) · support@foxsystemstech.com");
  L.push("- Countries served: Egypt, Saudi Arabia, Kuwait, and the wider Gulf");
  L.push("- Languages: English and Arabic throughout, right-to-left native");
  L.push("");
  L.push("## Products");
  L.push("");
  L.push("Each product page carries a video tour, screenshots, an FAQ and plans.");
  L.push("");
  for (const [slug, title, en, ar] of PRODUCTS) {
    L.push(`- [${title}](${ORIGIN}/solutions/${slug}): ${en}.`);
    L.push(`  - Arabic: ${ORIGIN}/ar/solutions/${slug} — ${ar}.`);
  }
  L.push("");
  L.push("## Free calculators");
  L.push("");
  for (const [slug, en, ar] of TOOLS) {
    L.push(`- [${en}](${ORIGIN}/tools/${slug}) · Arabic: ${ORIGIN}/ar/tools/${slug} — ${ar}`);
  }
  L.push(`- [All tools](${ORIGIN}/tools) · ${ORIGIN}/ar/tools`);
  L.push("");
  L.push("## Guides and articles");
  L.push("");
  L.push(`Every article exists in both languages. English index: ${ORIGIN}/articles · Arabic index: ${ORIGIN}/ar/articles`);
  L.push("");
  for (const a of articles) {
    if (!a.en?.title) continue;
    L.push(`- [${a.en.title}](${ORIGIN}/articles/${a.id})`);
    if (a.ar?.title) L.push(`  - ${a.ar.title} — ${ORIGIN}/ar/articles/${a.id}`);
  }
  L.push("");
  L.push("## Feeds");
  L.push("");
  L.push(`- English articles: ${ORIGIN}/rss.xml`);
  L.push(`- Arabic articles: ${ORIGIN}/ar/rss.xml`);
  L.push(`- Both languages: ${ORIGIN}/rss-all.xml`);
  L.push(`- Sitemap: ${ORIGIN}/sitemap.xml`);
  L.push(`- Everything in one file, articles in full: ${ORIGIN}/llms-full.txt`);
  L.push("");
  L.push("## Company");
  L.push("");
  L.push(`- [Services](${ORIGIN}/services) · [Pricing](${ORIGIN}/pricing) · [Case studies](${ORIGIN}/case-studies) · [Book a walkthrough](${ORIGIN}/book) · [Contact](${ORIGIN}/contact)`);
  L.push(`- Arabic: ${ORIGIN}/ar/services · ${ORIGIN}/ar/pricing · ${ORIGIN}/ar/contact`);
  L.push("");
  return L.join("\n");
}

/** HTML body -> plain markdown-ish text, so the full file is one cheap read. */
function toText(html) {
  return html
    .replace(/<h2[^>]*>/g, "\n### ")
    .replace(/<h3[^>]*>/g, "\n#### ")
    .replace(/<\/h[1-6]>/g, "\n")
    .replace(/<li[^>]*>/g, "\n- ")
    .replace(/<\/(p|li|tr|ul|ol|table)>/g, "\n")
    .replace(/<t[hd][^>]*>/g, " | ")
    .replace(/<[^>]+>/g, "")
    .replace(/&mdash;/g, "—").replace(/&middot;/g, "·").replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .split("\n").map(l => l.trim()).join("\n")
    .trim();
}

/** The whole catalogue in one request, articles included in full. */
function buildFull(articles, byId) {
  const L = [build(articles)];
  L.push("");
  L.push("---");
  L.push("");
  L.push("# Full article text");
  L.push("");
  L.push("Every article below exists in English and Arabic. The text is the same as the published page.");
  for (const a of articles) {
    for (const lang of ["en", "ar"]) {
      const src = byId[a.id]?.[lang];
      if (!src?.content) continue;
      const url = `${ORIGIN}${lang === "ar" ? "/ar" : ""}/articles/${a.id}`;
      L.push("");
      L.push(`## ${src.title}`);
      L.push("");
      L.push(`- URL: ${url}`);
      L.push(`- Language: ${lang} · Published: ${src.date} · Category: ${src.category || "-"}`);
      if (src.subtitle) L.push(`- Summary: ${src.subtitle}`);
      L.push("");
      L.push(toText(src.content));
    }
  }
  L.push("");
  return L.join("\n");
}

if (process.argv[1]?.endsWith("generate-llms.mjs")) {
  const source = fs.readFileSync(SRC, "utf8");
  const articles = readArticles(source);
  const text = build(articles);
  fs.writeFileSync(OUT, text);
  console.log(`llms.txt: ${articles.length} articles, ${text.length} bytes -> ${OUT}`);

  const { articles: rows } = await import("./lib/extract-articles.mjs").then(m => m.extractArticles());
  const byId = {};
  for (const r of rows) (byId[r.id] ??= {})[r.language] = r;
  const full = buildFull(articles, byId);
  fs.writeFileSync(OUT_FULL, full);
  console.log(`llms-full.txt: ${(full.length / 1024).toFixed(0)} KB -> ${OUT_FULL}`);
}
