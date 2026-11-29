/**
 * A single tool page: /tools/<id> and /ar/tools/<id>.
 *
 * The widget is the smallest part of this page on purpose. A calculator with
 * no prose around it is a thin page — what earns the ranking is the method
 * section explaining how the maths works and the FAQ answering the questions
 * people actually type. Both come from data/tools.ts, so a new tool brings
 * its own content rather than inheriting an empty shell.
 */
import { Suspense } from "react";
import { lazyRetry } from "@/lib/lazyRetry";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { AlertTriangle, ArrowRight, Bug, Calculator, CalendarClock, FileText, Gauge, MessageCircle, Percent, Receipt, ShieldCheck, TrendingUp, Wallet, Landmark, Scale, PiggyBank, TrendingDown } from "lucide-react";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import { TOOLS, TOOL_IDS, TOOLS_INDEX_SEO, type ToolId } from "@/data/tools";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/utils/seo";
import SocialLinks from "@/components/SocialLinks";

// One chunk per tool: a visitor opening the invoice generator should not also
// download the bandwidth maths.
const WIDGETS: Record<ToolId, React.LazyExoticComponent<React.ComponentType<{ language: "en" | "ar" }>>> = {
  "crm-cost-calculator": lazyRetry(() => import("@/components/tools/CrmCostCalculator")),
  "bandwidth-calculator": lazyRetry(() => import("@/components/tools/BandwidthCalculator")),
  "commission-calculator": lazyRetry(() => import("@/components/tools/CommissionCalculator")),
  "installment-plan-generator": lazyRetry(() => import("@/components/tools/InstallmentPlanGenerator")),
  "invoice-generator": lazyRetry(() => import("@/components/tools/InvoiceGenerator")),
  "vat-calculator": lazyRetry(() => import("@/components/tools/VatCalculator")),
  "end-of-service-calculator": lazyRetry(() => import("@/components/tools/EndOfServiceCalculator")),
  "saudi-end-of-service-calculator": lazyRetry(() => import("@/components/tools/SaudiEndOfServiceCalculator")),
  "security-self-check": lazyRetry(() => import("@/components/tools/SecuritySelfCheck")),
  "pest-control-job-costing": lazyRetry(() => import("@/components/tools/PestControlJobCosting")),
  "field-force-roi": lazyRetry(() => import("@/components/tools/FieldForceRoi")),
  "financing-calculator": lazyRetry(() => import("@/components/tools/FinancingCalculator")),
  "dbr-calculator": lazyRetry(() => import("@/components/tools/DbrCalculator")),
  "deposit-calculator": lazyRetry(() => import("@/components/tools/DepositCalculator")),
  "depreciation-calculator": lazyRetry(() => import("@/components/tools/DepreciationCalculator")),
};

const ICONS = { Calculator, Gauge, Percent, CalendarClock, FileText, Receipt, Wallet, ShieldCheck, Bug, TrendingUp, Landmark, Scale, PiggyBank, TrendingDown };

const ORIGIN = "https://foxsystemstech.com";

const WHATSAPP = "https://wa.me/201038450546";

/**
 * WhatsApp with the page already named in the message. Someone arriving from a
 * calculator is asking about that calculation, and making them type it out
 * loses most of them.
 */
function waLink(toolName: string, isArabic: boolean) {
  const text = isArabic
    ? `مرحبًا، استخدمت ${toolName} على موقعكم وعندي سؤال بخصوص شركتي.`
    : `Hi — I just used the ${toolName} on your site and I have a question about my company.`;
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

const T = {
  en: {
    badge: "Free tool",
    more: "Other free tools",
    related: "Related",
    back: "All tools",
    loading: "Loading…",
    ctaTitle: "Want this checked against your own numbers?",
    ctaSub: "Send us what you are working with and an engineer will go through it with you — including telling you when the cheaper option is the right one.",
    cta: "Talk to an engineer",
    wa: "Chat on WhatsApp",
    rights: "All rights reserved.",
  },
  ar: {
    badge: "أداة مجانية",
    more: "أدوات مجانية أخرى",
    related: "ذات صلة",
    back: "كل الأدوات",
    loading: "جارٍ التحميل…",
    ctaTitle: "تريد مراجعة هذا بأرقامك أنت؟",
    ctaSub: "أرسل لنا ما بين يديك وسيراجعه معك أحد المهندسين، بما في ذلك إخبارك متى يكون الخيار الأقل تكلفة هو الصحيح.",
    cta: "تحدّث إلى مهندس",
    wa: "تواصل عبر واتساب",
    rights: "جميع الحقوق محفوظة.",
  },
};

/**
 * WebApplication rather than SoftwareApplication: this runs in the browser and
 * is not installed. price 0 is stated explicitly because "free" in the copy is
 * not machine-readable.
 */
function toolSchema(name: string, description: string, url: string, language: "en" | "ar") {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: language === "ar" ? "ar-EG" : "en",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider: { "@type": "Organization", name: "Fox Systems", url: ORIGIN },
  });
}

interface Props {
  toolId: ToolId;
  language: "en" | "ar";
}

export default function ToolDetail({ toolId, language }: Props) {
  const tool = TOOLS[toolId];
  const isArabic = language === "ar";
  const t = T[language];
  const prefix = isArabic ? "/ar" : "";
  const copy = tool[language];
  const seo = tool.seo[language];
  const Icon = ICONS[tool.icon];
  const Widget = WIDGETS[toolId];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: isArabic ? "الرئيسية" : "Home", url: isArabic ? `${ORIGIN}/ar` : `${ORIGIN}/` },
    { name: isArabic ? "الأدوات" : "Tools", url: TOOLS_INDEX_SEO[language].canonicalUrl },
    { name: copy.name, url: seo.canonicalUrl },
  ]);

  // The annotation guards against TypeScript 5.5's inferred type predicates:
  // when TOOL_IDS held a single literal, `id !== toolId` narrowed to `never`
  // and every property access below failed to compile. It is redundant now
  // there are several tools, and cheap insurance if that ever reverses.
  const others: ToolId[] = (TOOL_IDS as readonly ToolId[]).filter(id => id !== toolId);

  return (
    <div
      className={`min-h-screen bg-background text-foreground ${isArabic ? "rtl" : "ltr"}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <SEOHead
        config={seo}
        organizationSchema
        breadcrumbSchema={breadcrumbSchema}
        faqSchema={generateFAQSchema(copy.faqs)}
        additionalSchema={toolSchema(copy.name, seo.description, seo.canonicalUrl, language)}
      />
      <Header language={language} />

      <section className="relative py-20 bg-hero-pattern overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
            className="max-w-3xl"
          >
            {/* The back link needs its own line — as a bare inline-flex it sat
                beside the badge and the two overlapped. */}
            <div className="mb-4">
              <Link
                href={`${prefix}/tools`}
                className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition"
              >
                <ArrowRight className={`w-3.5 h-3.5 ${isArabic ? "" : "rotate-180"}`} aria-hidden="true" />
                {t.back}
              </Link>
            </div>
            <span className="pill pill-gold mb-4 inline-flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {t.badge}
            </span>
            <h1
              className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", letterSpacing: "-0.025em" }}
            >
              {copy.name}
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">{copy.tagline}</p>
          </motion.div>
        </div>
      </section>

      <div className="container py-14 min-w-0">
        <p className="max-w-3xl text-muted-foreground leading-relaxed mb-8">{copy.intro}</p>

        {/* Tax and employment tools carry a standing caveat above the widget,
            not buried in the FAQ: rates and statute change, and the defaults
            are starting points rather than advice. */}
        {tool.advisory && (
          <div className="max-w-3xl mb-8 p-5 rounded-xl border border-amber-500/40 bg-amber-500/5 flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-muted-foreground leading-relaxed">{tool.advisory[language]}</p>
          </div>
        )}

        <Suspense
          fallback={
            <div className="py-20 text-center text-sm text-muted-foreground">{t.loading}</div>
          }
        >
          <Widget language={language} />
        </Suspense>

        {/* method — the part that actually ranks */}
        <section className="mt-14 pt-12 border-t border-border max-w-3xl">
          <h2 className="text-2xl font-extrabold mb-4" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
            {copy.method.title}
          </h2>
          <div className="space-y-4">
            {copy.method.body.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <Link
            href={`${prefix}${tool.related.href}`}
            className="inline-flex items-center gap-2 mt-6 font-semibold text-primary hover:gap-3 transition-all"
          >
            {isArabic ? tool.related.ar : tool.related.en}
            <ArrowRight className={`w-4 h-4 ${isArabic ? "rotate-180" : ""}`} aria-hidden="true" />
          </Link>
        </section>

        {/* FAQ — matches the FAQPage schema above */}
        <section className="mt-12 pt-10 border-t border-border max-w-3xl">
          <h2 className="text-2xl font-extrabold mb-5" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
            {isArabic ? "أسئلة شائعة" : "Common questions"}
          </h2>
          <div className="space-y-4">
            {copy.faqs.map(f => (
              <details key={f.q} className="group p-5 rounded-xl border border-border bg-card">
                <summary className="font-bold cursor-pointer list-none flex justify-between gap-3">
                  {f.q}
                  <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {others.length > 0 && (
          <section className="mt-12 pt-10 border-t border-border">
            <h2 className="text-xl font-extrabold mb-5" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              {t.more}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {others.map(id => {
                const o = TOOLS[id];
                const OIcon = ICONS[o.icon];
                return (
                  <Link
                    key={id}
                    href={`${prefix}/tools/${id}`}
                    className="p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
                  >
                    <OIcon className="w-6 h-6 text-primary mb-3" aria-hidden="true" />
                    <h3 className="font-bold mb-1">{o[language].name}</h3>
                    <p className="text-sm text-muted-foreground leading-snug">{o[language].tagline}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Every other page type on the site offers WhatsApp; these ten did
            not, which also meant whatsapp_click could never fire from the
            highest-intent pages on the site. */}
        <section className="mt-12 rounded-2xl bg-[var(--navy)] text-white p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl font-extrabold mb-1.5" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              {t.ctaTitle}
            </h2>
            <p className="text-white/70 text-sm leading-relaxed">{t.ctaSub}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`${prefix}${tool.product?.href ?? "/contact"}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[var(--navy)] font-bold hover:gap-3 transition-all"
            >
              {tool.product ? (isArabic ? tool.product.ar : tool.product.en) : t.cta}
              <ArrowRight className={`w-4 h-4 ${isArabic ? "rotate-180" : ""}`} aria-hidden="true" />
            </Link>
            <a
              href={waLink(copy.name, isArabic)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 font-bold hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {t.wa}
            </a>
          </div>
        </section>
      </div>

      <footer className="bg-[var(--navy)] text-white py-10">
        <div className="container text-center">
          <SocialLinks isArabic={isArabic} className="justify-center mb-4" />
          <p className="text-white/40 text-sm">
            © 2026 Fox Systems. {t.rights} · Egypt · Saudi Arabia · Kuwait
          </p>
        </div>
      </footer>

      <a
        href={waLink(copy.name, isArabic)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        aria-label={t.wa}
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
