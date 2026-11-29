import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";
import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { serviceSEOConfigs, arabicSEOConfigs, generateBreadcrumbSchema } from "@/utils/seo";
import Header from "@/components/Header";
import SocialLinks from "@/components/SocialLinks";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

interface ArticlesProps {
  language: "en" | "ar";
}

const getArticleSEOConfig = (lang: "en" | "ar") => {
  // Fall back to the English config rather than spreading undefined. That is
  // what shipped <title>undefined</title> on /ar/articles when the Arabic
  // entry was missing — a silent failure that a missing key should not cause
  // again if another locale is added later.
  const baseConfig =
    (lang === "en" ? serviceSEOConfigs.articles : arabicSEOConfigs.articles) ?? serviceSEOConfigs.articles;
  return {
    ...baseConfig,
    language: lang,
    canonicalUrl: `https://foxsystemstech.com/${lang === "ar" ? "ar/" : ""}articles`,
  };
};

const getBreadcrumbSchema = (lang: "en" | "ar") => {
  const items = [
    { name: lang === "en" ? "Home" : "الرئيسية", url: `https://foxsystemstech.com/${lang === "ar" ? "ar/" : ""}` },
    { name: lang === "en" ? "Articles" : "المقالات", url: `https://foxsystemstech.com/${lang === "ar" ? "ar/" : ""}articles` },
  ];
  return generateBreadcrumbSchema(items);
};

const articles: Record<string, Record<"en" | "ar", Article>> = {
  "erp-accounting-software-egypt-comparison": {
    en: {
      id: "erp-accounting-software-egypt-comparison",
      title: "ERP and Accounting Software in Egypt: Odoo vs SAP vs Local Packages vs Purpose-Built",
      excerpt: "A straight comparison of the four options an Egyptian company actually chooses between, with price bands, ETA e-invoicing reality, Arabic support, implementation time and who each one genuinely fits.",
      category: "Business Software",
      author: "Fox Systems Team",
      date: "2026-11-29",
      readTime: "9 min read",
      image: "https://foxsystemstech.com/crm-solution.jpg",
    },
    ar: {
      id: "erp-accounting-software-egypt-comparison",
      title: "برامج ERP والحسابات في مصر: أودو ولا SAP ولا برنامج محلي ولا نظام مخصص؟",
      excerpt: "مقارنة صريحة بين الخيارات الأربعة التي تختار الشركة المصرية بينها فعلًا: حدود الأسعار، والوضع الحقيقي لفاتورة الضرائب الإلكترونية، ودعم العربية، ومدة التنفيذ، ولمن يصلح كل خيار.",
      category: "برامج الشركات",
      author: "فريق فوكس سيستمز",
      date: "2026-11-29",
      readTime: "9 دقائق قراءة",
      image: "https://foxsystemstech.com/crm-solution.jpg",
    },
  },
  "vps-hosting-voip-pbx-servers": {
    en: {
      id: "vps-hosting-voip-pbx-servers",
      title: "Where to Host a PBX or VoIP Server: What to Check Before You Order",
      excerpt: "The bandwidth maths for concurrent calls, why clock speed beats core count, the out-of-band console you need when a firewall rule locks you out, and the billing terms to settle before you order.",
      category: "Infrastructure",
      author: "Fox Systems Team",
      date: "2026-11-21",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/hero-tech.jpg",
    },
    ar: {
      id: "vps-hosting-voip-pbx-servers",
      title: "أين تستضيف سيرفر السنترال أو الـ VoIP؟ ما يجب التأكد منه قبل الطلب",
      excerpt: "حساب الباندويدث للمكالمات المتزامنة، ولماذا سرعة المعالج أهم من عدد الأنوية، والكونسول الذي ستحتاجه لو أغلقت على نفسك الفايروول، وشروط الفاتورة التي يجب الاتفاق عليها قبل الطلب.",
      category: "البنية التحتية",
      author: "فريق فوكس سيستمز",
      date: "2026-11-21",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/hero-tech.jpg",
    },
  },
  "flat-vs-reducing-interest-rate": {
    en: {
      id: "flat-vs-reducing-interest-rate",
      title: "Flat vs Reducing Interest Rate: What a Financing Offer Really Costs",
      excerpt: "Why 20% flat and 20% reducing are very different prices: a worked example, the true APR, and how to compare two financing offers.",
      category: "Finance",
      author: "Fox Systems Team",
      date: "2026-09-29",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/showcase/finance-crm/contract.webp",
    },
    ar: {
      id: "flat-vs-reducing-interest-rate",
      title: "الفائدة الثابتة أم المتناقصة: كم يكلّفك عرض التمويل فعلًا؟",
      excerpt: "لماذا يختلف سعر 20% ثابتة عن 20% متناقصة كثيرًا: مثال محسوب، ومعدل التكلفة الحقيقي، وكيف تقارن بين عرضَي تمويل.",
      category: "التمويل",
      author: "فريق فوكس سيستمز",
      date: "2026-09-29",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/finance-crm/contract.webp",
    },
  },
  "eta-e-invoicing-egypt-guide": {
    en: {
      id: "eta-e-invoicing-egypt-guide",
      title: "ETA Tax Invoices in Egypt: Setup, Signing, Rejections",
      excerpt: "What the Tax Authority needs from each invoice, how e-seal signing works, why documents get rejected, and how to connect your system.",
      category: "Finance",
      author: "Fox Systems Team",
      date: "2026-09-29",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/finance-crm/invoice.webp",
    },
    ar: {
      id: "eta-e-invoicing-egypt-guide",
      title: "الفاتورة الإلكترونية في مصر ETA: التسجيل والتوقيع وأسباب الرفض",
      excerpt: "ما تحتاجه مصلحة الضرائب من كل فاتورة، وكيف يعمل التوقيع بالختم الإلكتروني، وأسباب رفض المستندات، وكيف تربط نظامك.",
      category: "التمويل",
      author: "فريق فوكس سيستمز",
      date: "2026-09-29",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/finance-crm/invoice.webp",
    },
  },
  "loan-management-software-finance-companies": {
    en: {
      id: "loan-management-software-finance-companies",
      title: "Loan Accounting Software for Lending Businesses",
      excerpt: "From the credit check to provisions: what a finance company should expect from its loan management system, and why it must post to the ledger.",
      category: "Finance",
      author: "Fox Systems Team",
      date: "2026-09-29",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/finance-crm/portfolio.webp",
    },
    ar: {
      id: "loan-management-software-finance-companies",
      title: "برنامج إدارة القروض لشركات التمويل: ما الذي تبحث عنه",
      excerpt: "من التقييم الائتماني حتى المخصصات: ما تتوقعه شركة التمويل من نظام إدارة القروض، ولماذا يجب أن يرحّل إلى الدفاتر.",
      category: "التمويل",
      author: "فريق فوكس سيستمز",
      date: "2026-09-29",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/finance-crm/portfolio.webp",
    },
  },
  "real-estate-installment-management": {
    en: {
      id: "real-estate-installment-management",
      title: "Managing Property Instalments Without a Spreadsheet",
      excerpt: "A signed contract is the start of a four-year payment schedule. Here is why spreadsheets fail at it and what to track instead.",
      author: "Fox Systems Team",
      date: "2026-09-24",
      category: "CRM",
      readTime: "8 min read",
      image: "https://foxsystemstech.com/showcase/realestate-crm/payments.webp",
    },
    ar: {
      id: "real-estate-installment-management",
      title: "إدارة أقساط العقارات دون جداول إكسل",
      excerpt: "العقد الموقَّع هو بداية جدول سداد يمتد أربع سنوات. لماذا تفشل جداول إكسل في إدارته، وما الذي ينبغي تتبّعه بدلًا منها.",
      author: "فريق فوكس سيستمز",
      date: "2026-09-24",
      category: "CRM",
      readTime: "8 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/realestate-crm/payments.webp",
    },
  },
  "real-estate-lead-response-time": {
    en: {
      id: "real-estate-lead-response-time",
      title: "Why Property Leads Go Cold, and How to Stop It",
      excerpt: "A property enquiry has a short half-life. Most are lost to process, not to price — here is where they leak.",
      author: "Fox Systems Team",
      date: "2026-09-24",
      category: "CRM",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/realestate-crm/leads.webp",
    },
    ar: {
      id: "real-estate-lead-response-time",
      title: "لماذا يفتُر العملاء المحتملون في العقارات، وكيف توقف ذلك",
      excerpt: "عمر الاستفسار العقاري قصير، ويُفقد معظم العملاء بسبب آليات العمل لا بسبب السعر. إليك مواضع التسريب.",
      author: "فريق فوكس سيستمز",
      date: "2026-09-24",
      category: "CRM",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/realestate-crm/leads.webp",
    },
  },
  "pest-control-route-optimisation": {
    en: {
      id: "pest-control-route-optimisation",
      title: "Scheduling Pest Control Rounds When Everything Changes",
      excerpt: "A technician calls in sick and the day has to be rebuilt. Here is what scheduling software actually has to do.",
      author: "Fox Systems Team",
      date: "2026-09-24",
      category: "Software",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/pestcontrol-crm/schedule.webp",
    },
    ar: {
      id: "pest-control-route-optimisation",
      title: "جدولة خطوط سير مكافحة الآفات حين يتغيّر كل شيء",
      excerpt: "يمرض فنيّ فيلزم إعادة بناء اليوم بأكمله. هذا ما ينبغي أن يفعله برنامج الجدولة فعليًا.",
      author: "فريق فوكس سيستمز",
      date: "2026-09-24",
      category: "البرمجيات",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/pestcontrol-crm/schedule.webp",
    },
  },
  "pest-control-device-monitoring": {
    en: {
      id: "pest-control-device-monitoring",
      title: "QR-Coded Devices and the Evidence Problem in Pest Control",
      excerpt: "A tick on a paper sheet proves nothing. Here is what device-level records give you that a checklist cannot.",
      author: "Fox Systems Team",
      date: "2026-09-24",
      category: "Software",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/pestcontrol-crm/devices.webp",
    },
    ar: {
      id: "pest-control-device-monitoring",
      title: "أجهزة برموز QR ومشكلة الإثبات في مكافحة الآفات",
      excerpt: "علامة على ورقة لا تُثبت شيئًا. إليك ما تمنحه سجلات الأجهزة ولا تمنحه القوائم الورقية.",
      author: "فريق فوكس سيستمز",
      date: "2026-09-24",
      category: "البرمجيات",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/pestcontrol-crm/devices.webp",
    },
  },
  "pharma-visit-verification": {
    en: {
      id: "pharma-visit-verification",
      title: "When a Visit Report Is Just a Claim",
      excerpt: "A medical rep's visit report is a claim until something backs it. Here is what changes when visits are verified.",
      author: "Fox Systems Team",
      date: "2026-09-24",
      category: "CRM",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/medical-crm/dashboard.webp",
    },
    ar: {
      id: "pharma-visit-verification",
      title: "حين يكون تقرير الزيارة مجرد ادّعاء",
      excerpt: "يظل تقرير زيارة المندوب مجرد ادّعاء حتى يسنده دليل. إليك ما يتغيّر حين تصبح الزيارات موثَّقة.",
      author: "فريق فوكس سيستمز",
      date: "2026-09-24",
      category: "CRM",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/medical-crm/dashboard.webp",
    },
  },
  "pharma-sample-management": {
    en: {
      id: "pharma-sample-management",
      title: "Sample Accountability: A Custody Problem, Not a Stock Problem",
      excerpt: "Sample stock is not ordinary inventory. It moves between hands, it expires, and you may have to account for one batch.",
      author: "Fox Systems Team",
      date: "2026-09-24",
      category: "CRM",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/medical-crm/samples.webp",
    },
    ar: {
      id: "pharma-sample-management",
      title: "المحاسبة على العيّنات: مسألة عهدة لا مسألة مخزون",
      excerpt: "مخزون العيّنات ليس مخزونًا اعتياديًا: ينتقل بين الأيدي، وينتهي صلاحيته، وقد تُطالَب بالمحاسبة على تشغيلة بعينها.",
      author: "فريق فوكس سيستمز",
      date: "2026-09-24",
      category: "CRM",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/medical-crm/samples.webp",
    },
  },

  "shop-accounting-software": {
    en: {
      id: "shop-accounting-software",
      title: "How to Choose Accounting Software for Your Shop",
      excerpt: "Good sales but no profit at month end? The six things shop accounting and inventory software must do, and when Excel stops being enough.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-10-31",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
    ar: {
      id: "shop-accounting-software",
      title: "كيف تختار برنامج حسابات للمحلات",
      excerpt: "مبيعات جيدة وربح غائب آخر الشهر؟ ستة أمور يجب أن يؤديها برنامج الحسابات والمخازن، ومتى لا يكفي الإكسل.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-10-31",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
  },

  "shop-cashier-software": {
    en: {
      id: "shop-cashier-software",
      title: "Cashier Software for Shops: Is a Free One Enough?",
      excerpt: "What a shop POS must do, where free cashier programs stop, and the questions to ask before you choose.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-11-01",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
    ar: {
      id: "shop-cashier-software",
      title: "برنامج كاشير للمحلات: هل يكفي البرنامج المجاني؟",
      excerpt: "ما يجب أن يؤديه برنامج الكاشير للمحل، وأين تتوقف البرامج المجانية، وأسئلة تطرحها قبل الاختيار.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-11-01",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
  },

  "cctv-installation-for-companies": {
    en: {
      id: "cctv-installation-for-companies",
      title: "CCTV Installation for Companies: How to Choose the Right System",
      excerpt: "What to see, how many days to keep, analogue or IP, safe phone viewing, and the mistakes we find on site. A practical checklist before you install.",
      category: "Infrastructure",
      author: "Fox Systems Team",
      date: "2026-11-08",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/services/hardware-og.jpg",
    },
    ar: {
      id: "cctv-installation-for-companies",
      title: "تركيب كاميرات مراقبة للشركات: كيف تختار النظام المناسب",
      excerpt: "ماذا تحتاج أن ترى، وكم يومًا تحتفظ بالتسجيل، وتناظرية أم IP، والمشاهدة الآمنة من الهاتف، والأخطاء الشائعة. قائمة عملية قبل التركيب.",
      category: "البنية التحتية",
      author: "فريق فوكس سيستمز",
      date: "2026-11-08",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/services/hardware-og.jpg",
    },
  },

  "warehouse-inventory-software": {
    en: {
      id: "warehouse-inventory-software",
      title: "Warehouse and Inventory Software: What to Look For",
      excerpt: "Stock that never matches the shelf? Seven things warehouse software must do, common mistakes, and questions to ask before you buy.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-11-15",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
    ar: {
      id: "warehouse-inventory-software",
      title: "برنامج مخازن: ما الذي تبحث عنه قبل أن تختار",
      excerpt: "مخزون لا يطابق الرف؟ سبعة أمور يجب أن يؤديها برنامج المخازن، وأخطاء شائعة، وأسئلة تطرحها قبل الشراء.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-11-15",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
  },

  "installment-sales-software": {
    en: {
      id: "installment-sales-software",
      title: "Installment Sales Software for Shops: How to Choose One",
      excerpt: "Selling on installments? The six things the software must track, the mistakes that lose money, and the questions to ask before you choose.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-11-22",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
    ar: {
      id: "installment-sales-software",
      title: "برنامج تقسيط للمحلات: كيف تختار نظام أقساط يحمي أموالك",
      excerpt: "تبيع بالتقسيط؟ ستة أمور يجب أن يتابعها برنامج الأقساط، وأخطاء تضيّع أموالك، وأسئلة تطرحها قبل أن تختار.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-11-22",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/services/crm-og.jpg",
    },
  },

  "social-insurance-calculation-egypt": {
    en: {
      id: "social-insurance-calculation-egypt",
      title: "How to Calculate Social Insurance from Salary in Egypt",
      excerpt: "Employee 11%, employer 18.75% of the insurable wage: a worked example, the yearly limits, and five mistakes that cost companies fines.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-11-29",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/showcase/hr-crm/payroll.webp",
    },
    ar: {
      id: "social-insurance-calculation-egypt",
      title: "حساب التأمينات الاجتماعية من الراتب في مصر",
      excerpt: "حصة العامل 11% وحصة صاحب العمل 18.75% من أجر الاشتراك: مثال عملي، والحدود السنوية، وخمسة أخطاء تكلف الشركات غرامات.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-11-29",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/hr-crm/payroll.webp",
    },
  },

  "real-estate-crm-egypt": {
    en: {
      id: "real-estate-crm-egypt",
      title: "How to Choose a Real Estate CRM in Egypt",
      excerpt: "Property sales is not a normal sales cycle. Here is what a real estate CRM in Egypt has to handle that a generic CRM does not.",
      category: "CRM",
      author: "Fox Systems Team",
      date: "2026-09-23",
      readTime: "9 min read",
      image: "https://foxsystemstech.com/showcase/realestate-crm/pipeline.webp",
    },
    ar: {
      id: "real-estate-crm-egypt",
      title: "كيف تختار نظام CRM عقاري في مصر",
      excerpt: "مبيعات العقارات ليست دورة بيع اعتيادية. إليك ما يجب أن يعالجه نظام CRM عقاري في مصر ولا يعالجه النظام العام.",
      category: "CRM",
      author: "فريق فوكس سيستمز",
      date: "2026-09-23",
      readTime: "9 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/realestate-crm/pipeline.webp",
    },
  },
  "pest-control-software-egypt": {
    en: {
      id: "pest-control-software-egypt",
      title: "Pest Control Software: What Field Service Teams Actually Need",
      excerpt: "Pest control is a routing and evidence business. Here is what software has to handle that a generic CRM or a whiteboard cannot.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-09-23",
      readTime: "8 min read",
      image: "https://foxsystemstech.com/showcase/pestcontrol-crm/dispatch.webp",
    },
    ar: {
      id: "pest-control-software-egypt",
      title: "برنامج مكافحة الحشرات: ما تحتاجه فرق الخدمات الميدانية فعلًا",
      excerpt: "مكافحة الآفات عمل قوامه خطوط السير والإثبات. إليك ما يجب أن يعالجه البرنامج ولا يعالجه نظام CRM عام أو سبورة.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-09-23",
      readTime: "8 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/pestcontrol-crm/dispatch.webp",
    },
  },
  "medical-crm-pharma-egypt": {
    en: {
      id: "medical-crm-pharma-egypt",
      title: "Medical CRM for Pharmaceutical Field Teams in Egypt",
      excerpt: "A pharma field force has requirements no general CRM covers: provable visits, sample batch custody, and coverage measured against a plan.",
      category: "CRM",
      author: "Fox Systems Team",
      date: "2026-09-23",
      readTime: "8 min read",
      image: "https://foxsystemstech.com/showcase/medical-crm/dashboard.webp",
    },
    ar: {
      id: "medical-crm-pharma-egypt",
      title: "نظام CRM طبي للفرق الميدانية في شركات الأدوية بمصر",
      excerpt: "للفريق الميداني في شركات الأدوية متطلبات لا يوفّرها أي نظام CRM عام: زيارات قابلة للإثبات، وعهدة لتشغيلات العيّنات، وتغطية تُقاس على خطة.",
      category: "CRM",
      author: "فريق فوكس سيستمز",
      date: "2026-09-23",
      readTime: "8 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/medical-crm/dashboard.webp",
    },
  },
  "hr-payroll-software-egypt-gulf": {
    en: {
      id: "hr-payroll-software-egypt-gulf",
      title: "HR and Payroll Software for Egypt, Saudi Arabia and Kuwait",
      excerpt: "Payroll across the region is a legal calculation, not a spreadsheet: social insurance, tax bands and leave all change by country and by date.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-09-28",
      readTime: "7 min read",
      image: "https://foxsystemstech.com/showcase/hr-crm/payroll.webp",
    },
    ar: {
      id: "hr-payroll-software-egypt-gulf",
      title: "برنامج الموارد البشرية والرواتب لمصر والسعودية والكويت",
      excerpt: "الرواتب في المنطقة حساب قانوني لا جدول إكسل: التأمينات الاجتماعية وشرائح الضريبة والإجازات تختلف باختلاف الدولة والتاريخ.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-09-28",
      readTime: "7 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/hr-crm/payroll.webp",
    },
  },
  "saudi-payroll-wps-mudad": {
    en: {
      id: "saudi-payroll-wps-mudad",
      title: "Payroll in Saudi Arabia: Wage Protection, Mudad and GOSI",
      excerpt: "A Saudi payroll has to produce the salaries, the bank payment and the wage file every month. Where companies usually slip, and a monthly checklist.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-09-29",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/showcase/hr-crm/payslip.webp",
    },
    ar: {
      id: "saudi-payroll-wps-mudad",
      title: "الرواتب في السعودية: حماية الأجور ومدد والتأمينات الاجتماعية",
      excerpt: "يجب أن تُخرج دورة الرواتب السعودية كل شهر الرواتب والتحويل البنكي وملف الأجور. أين تتعثر الشركات عادةً، مع قائمة مراجعة شهرية.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-09-29",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/hr-crm/payslip.webp",
    },
  },
  "medical-rep-app": {
    en: {
      id: "medical-rep-app",
      title: "Medical Rep App: What Pharma Reps and Managers Need",
      excerpt: "The rep wants speed; the manager wants proof, coverage and sales against calls. The features that serve both, and how to test Arabic and offline before you choose.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-09-29",
      readTime: "6 min read",
      image: "https://foxsystemstech.com/showcase/medical-crm/gps-check-in.webp",
    },
    ar: {
      id: "medical-rep-app",
      title: "برنامج المندوب الطبي: ما يحتاجه المندوب ومدير المبيعات فعلًا",
      excerpt: "يريد المندوب السرعة، ويريد المدير إثبات الزيارات والتغطية والمبيعات مقابل الزيارات. الخصائص التي تخدم الاثنين، وكيف تختبر العربية والعمل دون اتصال قبل الاختيار.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-09-29",
      readTime: "6 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/medical-crm/gps-check-in.webp",
    },
  },
  "e-detailing-pharma": {
    en: {
      id: "e-detailing-pharma",
      title: "E-detailing for Pharma Reps: A Practical Guide",
      excerpt: "Moving product presentations to the tablet: how to build decks reps finish, and the four measures worth watching afterwards.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-09-29",
      readTime: "5 min read",
      image: "https://foxsystemstech.com/showcase/medical-crm/dashboard.webp",
    },
    ar: {
      id: "e-detailing-pharma",
      title: "العرض الإلكتروني للمنتجات الطبية (e-detailing): دليل عملي للمندوبين",
      excerpt: "نقل عروض المنتجات إلى الجهاز اللوحي: كيف تبني عروضًا يُكملها المندوبون، والمقاييس الأربعة التي تستحق المتابعة بعد ذلك.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-09-29",
      readTime: "5 دقائق قراءة",
      image: "https://foxsystemstech.com/showcase/medical-crm/dashboard.webp",
    },
  },

  "ai-infrastructure-2026": {
    en: {
      id: "ai-infrastructure-2026",
      title: "The Future of Enterprise IT Infrastructure in 2026: AI-Native Foundations",
      excerpt: "As we move through 2026, the shift from traditional IT setups to AI-native infrastructure is no longer a luxury but a necessity for competitive enterprises.",
      category: "Infrastructure",
      author: "Fox Systems Team",
      date: "2026-04-10",
      readTime: "15 min read",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    },
    ar: {
      id: "ai-infrastructure-2026",
      title: "مستقبل البنية التحتية لتكنولوجيا المعلومات للمؤسسات في عام 2026: أسس تعتمد على الذكاء الاصطناعي",
      excerpt: "مع انتقالنا خلال عام 2026، لم يعد التحول من إعدادات تكنولوجيا المعلومات التقليدية إلى البنية التحتية القائمة على الذكاء الاصطناعي مجرد رفاهية بل ضرورة للمؤسسات التنافسية.",
      category: "البنية التحتية",
      author: "فريق فوكس سيستمز",
      date: "2026-04-10",
      readTime: "15 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    }
  },
  "odoo-erp-sme-2026": {
    en: {
      id: "odoo-erp-sme-2026",
      title: "Why 2026 is the Definitive Year for SMEs to Adopt Odoo ERP",
      excerpt: "For Small and Medium Enterprises (SMEs), 2026 offers unprecedented tools for growth. Discover why Odoo ERP is the central engine for modern business success.",
      category: "Software",
      author: "Fox Systems Team",
      date: "2026-04-08",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    },
    ar: {
      id: "odoo-erp-sme-2026",
      title: "لماذا يعد عام 2026 العام الحاسم للشركات الصغيرة والمتوسطة لاعتماد Odoo ERP",
      excerpt: "بالنسبة للشركات الصغيرة والمتوسطة (SMEs)، يقدم عام 2026 أدوات غير مسبوقة للنمو. اكتشف لماذا يعد Odoo ERP المحرك المركزي لنجاح الأعمال الحديثة.",
      category: "البرمجيات",
      author: "فريق فوكس سيستمز",
      date: "2026-04-08",
      readTime: "12 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    }
  },
  "cybersecurity-distributed-workforce-2026": {
    en: {
      id: "cybersecurity-distributed-workforce-2026",
      title: "Cybersecurity in 2026: Protecting the Distributed Workforce",
      excerpt: "With remote and hybrid work now the standard, traditional security perimeters have vanished. Learn the essential strategies to protect your data in a borderless world.",
      category: "Cybersecurity",
      author: "Fox Systems Team",
      date: "2026-04-05",
      readTime: "14 min read",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
    },
    ar: {
      id: "cybersecurity-distributed-workforce-2026",
      title: "الأمن السيبراني في عام 2026: حماية القوى العاملة الموزعة",
      excerpt: "مع كون العمل عن بعد والهجين هو المعيار الآن، اختفت حدود الأمان التقليدية. تعرف على الاستراتيجيات الأساسية لحماية بياناتك في عالم بلا حدود.",
      category: "الأمن السيبراني",
      author: "فريق فوكس سيستمز",
      date: "2026-04-05",
      readTime: "14 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
    }
  },
  "voip-basics": {
    en: {
      id: "voip-basics",
      title: "Understanding VoIP Technology: The Complete Guide",
      excerpt: "Learn the fundamentals of Voice over Internet Protocol and how it revolutionizes business communication.",
      category: "VoIP",
      author: "Fox Systems Team",
      date: "2025-01-15",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "voip-basics",
      title: "فهم تقنية VoIP: الدليل الكامل",
      excerpt: "تعرف على أساسيات بروتوكول الصوت عبر الإنترنت وكيف يغير اتصالات الأعمال.",
      category: "VoIP",
      author: "فريق فوكس سيستمز",
      date: "2025-01-15",
      readTime: "8 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "pbx-systems": {
    en: {
      id: "pbx-systems",
      title: "Private Branch Exchange (PBX) Systems Explained",
      excerpt: "Discover how PBX systems improve internal communication and reduce telecommunications costs.",
      category: "PBX",
      author: "Fox Systems Team",
      date: "2025-01-12",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "pbx-systems",
      title: "أنظمة PBX المشروحة: دليل شامل",
      excerpt: "اكتشف كيف تعمل أنظمة PBX على تحسين الاتصالات الداخلية وتقليل تكاليف الاتصالات.",
      category: "PBX",
      author: "فريق فوكس سيستمز",
      date: "2025-01-12",
      readTime: "10 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "asterisk-server": {
    en: {
      id: "asterisk-server",
      title: "Asterisk Server: Building Powerful Communication Systems",
      excerpt: "Explore how Asterisk enables flexible and scalable telecommunications infrastructure.",
      category: "Asterisk",
      author: "Fox Systems Team",
      date: "2025-01-10",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "asterisk-server",
      title: "خادم Asterisk: بناء أنظمة اتصالات قوية",
      excerpt: "استكشف كيف يتيح Asterisk بنية تحتية مرنة وقابلة للتوسع للاتصالات.",
      category: "Asterisk",
      author: "فريق فوكس سيستمز",
      date: "2025-01-10",
      readTime: "12 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "telecom-trends": {
    en: {
      id: "telecom-trends",
      title: "2025 Telecommunications Trends: What's Next?",
      excerpt: "Stay ahead with insights into the latest telecommunications industry trends and innovations.",
      category: "Telecommunications",
      author: "Fox Systems Team",
      date: "2025-01-08",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "telecom-trends",
      title: "اتجهات الاتصالات لعام 2025: ماذا بعد؟",
      excerpt: "ابق في المقدمة مع رؤى حول أحدث اتجاهات صناعة الاتصالات والابتكارات.",
      category: "الاتصالات",
      author: "فريق فوكس سيستمز",
      date: "2025-01-08",
      readTime: "7 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "voip-security": {
    en: {
      id: "voip-security",
      title: "VoIP Security: Protecting Your Communications",
      excerpt: "Essential security measures and best practices for protecting your VoIP infrastructure.",
      category: "VoIP",
      author: "Fox Systems Team",
      date: "2025-01-05",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "voip-security",
      title: "أمان VoIP: حماية اتصالاتك",
      excerpt: "إجراءات أمنية أساسية وأفضل الممارسات لحماية بنية VoIP التحتية الخاصة بك.",
      category: "VoIP",
      author: "فريق فوكس سيستمز",
      date: "2025-01-05",
      readTime: "9 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "crm-implementation": {
    en: {
      id: "crm-implementation",
      title: "Implementing CRM Systems: A Step-by-Step Guide",
      excerpt: "Learn how to successfully implement a CRM system in your organization and maximize adoption.",
      category: "CRM",
      author: "Fox Systems Team",
      date: "2025-01-14",
      readTime: "11 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "crm-implementation",
      title: "تنفيذ أنظمة CRM: دليل خطوة بخطوة",
      excerpt: "تعرف على كيفية تنفيذ نظام CRM بنجاح في مؤسستك وتحقيق أقصى استفادة منه.",
      category: "CRM",
      author: "فريق فوكس سيستمز",
      date: "2025-01-14",
      readTime: "11 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "cybersecurity-best-practices": {
    en: {
      id: "cybersecurity-best-practices",
      title: "Essential Cybersecurity Best Practices for Businesses",
      excerpt: "Protect your organization from cyber threats with these essential security practices and protocols.",
      category: "Cybersecurity",
      author: "Fox Systems Team",
      date: "2025-01-13",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "cybersecurity-best-practices",
      title: "أفضل ممارسات الأمن السيبراني الأساسية للشركات",
      excerpt: "احمِ مؤسستك من التهديدات السيبرانية باستخدام هذه الممارسات والبروتوكولات الأمنية الأساسية.",
      category: "الأمن السيبراني",
      author: "فريق فوكس سيستمز",
      date: "2025-01-13",
      readTime: "10 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "network-infrastructure": {
    en: {
      id: "network-infrastructure",
      title: "Building Robust Network Infrastructure",
      excerpt: "Design and implement a reliable network infrastructure that supports your business growth.",
      category: "Networking",
      author: "Fox Systems Team",
      date: "2025-01-11",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "network-infrastructure",
      title: "بناء بنية تحتية قوية للشبكة",
      excerpt: "تصميم وتنفيذ بنية تحتية موثوقة للشبكة تدعم نمو عملك.",
      category: "الشبكات",
      author: "فريق فوكس سيستمز",
      date: "2025-01-11",
      readTime: "9 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "firewall-security": {
    en: {
      id: "firewall-security",
      title: "Advanced Firewall Security Solutions",
      excerpt: "Understand firewall technologies and how they protect your network from unauthorized access.",
      category: "Cybersecurity",
      author: "Fox Systems Team",
      date: "2025-01-09",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "firewall-security",
      title: "حلول أمان جدار الحماية المتقدمة",
      excerpt: "فهم تقنيات جدار الحماية وكيف تحمي شبكتك من الوصول غير المصرح به.",
      category: "الأمن السيبراني",
      author: "فريق فوكس سيستمز",
      date: "2025-01-09",
      readTime: "8 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "cloud-infrastructure": {
    en: {
      id: "cloud-infrastructure",
      title: "Cloud Infrastructure: Migrating Your Business",
      excerpt: "Explore the benefits of cloud infrastructure and best practices for a successful migration.",
      category: "Infrastructure",
      author: "Fox Systems Team",
      date: "2025-01-07",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "cloud-infrastructure",
      title: "البنية التحتية السحابية: ترحيل أعمالك",
      excerpt: "استكشف فوائد البنية التحتية السحابية وأفضل الممارسات لترحيل ناجح.",
      category: "البنية التحتية",
      author: "فريق فوكس سيستمز",
      date: "2025-01-07",
      readTime: "12 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "website-design-trends": {
    en: {
      id: "website-design-trends",
      title: "2025 Website Design Trends & Best Practices",
      excerpt: "Discover the latest website design trends and how to create engaging user experiences.",
      category: "Web Design",
      author: "Fox Systems Team",
      date: "2025-01-06",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "website-design-trends",
      title: "اتجهات تصميم المواقع لعام 2025 وأفضل الممارسات",
      excerpt: "اكتشف أحدث اتجاهات تصميم المواقع وكيفية إنشاء تجارب مستخدم جذابة.",
      category: "تصميم المواقع",
      author: "فريق فوكس سيستمز",
      date: "2025-01-06",
      readTime: "7 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "domain-dns-management": {
    en: {
      id: "domain-dns-management",
      title: "Complete Guide to Domain and DNS Management",
      excerpt: "Master domain registration, DNS configuration, and Active Directory management.",
      category: "Domain Services",
      author: "Fox Systems Team",
      date: "2025-01-04",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "domain-dns-management",
      title: "الدليل الكامل لإدارة النطاق و DNS",
      excerpt: "اتقن تسجيل النطاق وتكوين DNS وإدارة Active Directory.",
      category: "خدمات النطاق",
      author: "فريق فوكس سيستمز",
      date: "2025-01-04",
      readTime: "10 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "it-support-contracts": {
    en: {
      id: "it-support-contracts",
      title: "Choosing the Right IT Support Contract",
      excerpt: "Compare different IT support models and find the perfect contract for your business needs.",
      category: "Support",
      author: "Fox Systems Team",
      date: "2025-01-03",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "it-support-contracts",
      title: "اختيار عقد دعم تكنولوجيا المعلومات المناسب",
      excerpt: "قارن بين نماذج دعم تكنولوجيا المعلومات المختلفة واعثر على العقد المثالي لاحتياجات عملك.",
      category: "الدعم",
      author: "فريق فوكس سيستمز",
      date: "2025-01-03",
      readTime: "6 دقائق قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "digital-transformation": {
    en: {
      id: "digital-transformation",
      title: "Digital Transformation: Your Roadmap to Success",
      excerpt: "Learn how digital transformation can revolutionize your business operations and efficiency.",
      category: "Infrastructure",
      author: "Fox Systems Team",
      date: "2025-01-02",
      readTime: "13 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "digital-transformation",
      title: "التحول الرقمي: خارطة الطريق للنجاح",
      excerpt: "تعرف على كيفية قيام التحول الرقمي بإحداث ثورة في عمليات عملك وكفاءته.",
      category: "البنية التحتية",
      author: "فريق فوكس سيستمز",
      date: "2025-01-02",
      readTime: "13 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  },
  "business-continuity-planning": {
    en: {
      id: "business-continuity-planning",
      title: "Business Continuity Planning & Disaster Recovery",
      excerpt: "Develop a comprehensive business continuity plan to ensure your organization stays resilient.",
      category: "Infrastructure",
      author: "Fox Systems Team",
      date: "2024-12-31",
      readTime: "11 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    },
    ar: {
      id: "business-continuity-planning",
      title: "تخطيط استمرارية الأعمال والتعافي من الكوارث",
      excerpt: "قم بتطوير خطة شاملة لاستمرارية الأعمال لضمان بقاء مؤسستك مرنة.",
      category: "البنية التحتية",
      author: "فريق فوكس سيستمز",
      date: "2024-12-31",
      readTime: "11 دقيقة قراءة",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    }
  }
};

export default function Articles({ language }: ArticlesProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;
  const isArabic = language === "ar";

  const allArticles = Object.values(articles).map(a => a[language]);
  const totalPages = Math.ceil(allArticles.length / articlesPerPage);

  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = allArticles.slice(indexOfFirstArticle, indexOfLastArticle);

  const langPrefix = isArabic ? "/ar" : "";

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <>
      <SEOHead
        config={getArticleSEOConfig(language)}
        organizationSchema={true}
        breadcrumbSchema={getBreadcrumbSchema(language)}
      />
      <div
        className={`min-h-screen bg-background text-foreground transition-colors ${isArabic ? "rtl" : "ltr"}`}
        dir={isArabic ? "rtl" : "ltr"}
      >
        <Header language={language} />

        {/* Main content */}
        <main className="container mx-auto p-4 md:p-8">
          <section className="py-12">
            <h1 className="text-4xl font-bold text-center mb-12">
              {language === "en" ? "Our Latest Articles" : "أحدث مقالاتنا"}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentArticles.map((article) => (
                <Card key={article.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={article.image}
                    alt={article.title}
                    width={800} height={384} loading="lazy" decoding="async"
                    className="w-full h-48 object-cover"
                  />
                  <CardHeader className="flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="w-4 h-4 text-primary" />
                      <span className="text-xs font-semibold text-primary uppercase">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      {article.title}
                    </h3>
                    <div className="flex items-center text-sm text-muted-foreground gap-4 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{article.author}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                      {article.excerpt}
                    </p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link href={`${langPrefix}/articles/${article.id}`}>
                      <Button className="w-full group">
                        {language === "en" ? "Read More" : "اقرأ المزيد"}
                        <ArrowRight className={`w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 ${isArabic ? "rotate-180" : ""}`} />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-12 gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                  <Button
                    key={number}
                    variant={currentPage === number ? "default" : "outline"}
                    onClick={() => {
                      setCurrentPage(number);
                      window.scrollTo(0, 0);
                    }}
                    className="w-10 h-10 p-0"
                  >
                    {number}
                  </Button>
                ))}
              </div>
            )}
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-foreground/5 border-t border-border py-8 mt-12">
          <div className="container">
            <div className="text-center text-sm text-muted-foreground">
              <SocialLinks isArabic={isArabic} tone="light" className="justify-center mb-4" />
              <p>© 2024 Fox Systems. {language === "en" ? "All rights reserved." : "جميع الحقوق محفوظة."}</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
