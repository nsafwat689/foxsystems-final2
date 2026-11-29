import { useEffect } from "react";

/**
 * Verified public profiles for the Fox Systems entity.
 *
 * Search engines use sameAs to tie the site to the business, so every schema
 * block must emit the same list — a URL that 404s weakens the association.
 * Add a profile here only once you've confirmed it resolves.
 */
export const SOCIAL_PROFILES = [
  // Supplied by the owner 2026-09-23. Tracking parameters (stkn, fbclid,
  // mibextid) are stripped on purpose: sameAs should carry the stable
  // canonical URL, not a click identifier that expires.
  "https://www.instagram.com/fox_systems_",
  "https://x.com/Fox_systemsinfo",
  "https://www.facebook.com/share/1MgVxHhwoy/",
  // The COMPANY page, not the /in/ personal profile: schema.org Organization
  // sameAs should reference the organisation's own page.
  "https://www.linkedin.com/company/fox-systems",
  // The Google Business Profile, so the listing and the site resolve to one
  // entity. The share link redirects to kgmid /g/11zxrzrd5k.
  "https://share.google/LopyMBpAWpevaXxJc",
  // B2B directories, added 2026-11-29. Trustpilot was loaded and checked: it is
  // our claimed profile (8 Badr street, Maadi, our phone), currently 0 reviews.
  // TechBehemoths is the same URL the shell's verification badge already links.
  // No YouTube entry: no channel is linked from the site and none was found.
  "https://www.trustpilot.com/review/foxsystemstech.com",
  "https://techbehemoths.com/company/fox-systems",
  "https://www.g2.com/sellers/fox-systems",
  "https://www.goodfirms.co/company/fox-systems",
  "https://www.sortlist.com/agency/fox-systems",
  "https://clutch.co/profile/fox-systems",
  "https://themanifest.com/company/fox-systems",
];

/** The business address, in one place. */
export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "8 Badr Street, Maadi",
  addressLocality: "Maadi",
  addressRegion: "Cairo",
  addressCountry: "EG",
};

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
  language: "en" | "ar";
  /**
   * Open Graph object type. "article" makes a share render as an article on
   * Facebook and LinkedIn — with the headline and date treated as such —
   * rather than as a generic page.
   */
  ogType?: "website" | "article";
  /** ISO date. Emitted as article:published_time when ogType is "article". */
  publishedTime?: string;
}

export const defaultSEOConfig: SEOConfig = {
  title: "CRM Systems & IT Solutions in Egypt | Fox Systems",
  description: "CRM systems, call centres, firewalls, VoIP and IT infrastructure across Egypt, Saudi Arabia and Kuwait. 300+ clients, 16+ years, 24/7 support.",
  keywords: "CRM Egypt, CRM system Egypt, CRM software Egypt, نظام CRM مصر, شركة CRM مصر, تطبيق CRM مصر, CRM Saudi Arabia, CRM Kuwait, CRM Middle East, نظام إدارة علاقات العملاء مصر, Fox Systems, Fox Systems Egypt, Fox Systems CRM, call center Egypt, call center solutions Egypt, مركز اتصال مصر, VoIP Egypt, VoIP solutions Middle East, firewall Egypt, firewall security Egypt, Sophos Egypt, Fortinet Egypt, جدار حماية مصر, Grandstream Egypt, network solutions Egypt, IT solutions Egypt, IT services Egypt, حلول تكنولوجيا المعلومات مصر, IT infrastructure Egypt, servers Egypt, خوادم مصر, ERP Egypt, Odoo Egypt, CRM implementation Egypt, CRM provider Egypt, best CRM company Egypt, CRM software Middle East, IT company Cairo, شركة تكنولوجيا المعلومات القاهرة, network security Egypt, cybersecurity Egypt, أمن سيبراني مصر, IT support Egypt, دعم تقني مصر, managed IT Egypt, hardware Egypt, laptops Egypt, PC Egypt, IT solutions Saudi Arabia, IT solutions Kuwait, خدمات IT السعودية, خدمات IT الكويت, call center Saudi Arabia, مركز اتصال السعودية, network Egypt, شبكات مصر, infrastructure Egypt, بنية تحتية مصر",
  ogTitle: "CRM Systems & IT Solutions Egypt | Fox Systems",
  ogDescription: "CRM & IT solutions for Egypt, KSA and Kuwait. Call Center, Firewall, VoIP, Network & Infrastructure. 300+ clients. 16+ years. 24/7 support.",
  ogImage: "https://foxsystemstech.com/og-image.jpg",
  canonicalUrl: "https://foxsystemstech.com/",
  language: "en",
};

export const serviceSEOConfigs: Record<string, SEOConfig> = {
  articles: {
    title: "Articles & IT Insights | Fox Systems Egypt",
    description: "Latest articles, guides, and insights on CRM systems, cybersecurity, VoIP, network infrastructure, and IT solutions in Egypt and the Middle East.",
    keywords: "Fox Systems articles, CRM tips Egypt, IT insights Egypt, cybersecurity guide, VoIP guide Middle East, technology blog Egypt",
    ogTitle: "IT Articles & Insights - Fox Systems Egypt",
    ogDescription: "Latest CRM and IT insights for businesses in Egypt and the Middle East",
    ogImage: "https://foxsystemstech.com/articles-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/articles",
    language: "en",
  },

  internet: {
    title: "Call Center & VoIP Egypt | Grandstream, Cisco | Fox Systems",
    description: "Call centre setup and VoIP in Egypt, Saudi Arabia and Kuwait. Grandstream and Cisco IP phones, IVR, call recording and CRM integration. 24/7 support.",
    keywords: "call center Egypt, call center setup Egypt, مركز اتصال مصر, VoIP Egypt, VoIP solutions Egypt, Grandstream Egypt, Cisco VoIP Egypt, IP phone Egypt, call center solutions Saudi Arabia, call center Kuwait, VoIP Middle East, leased line Egypt, corporate internet Egypt, IVR Egypt, call recording Egypt, CRM call center integration Egypt, خدمات اتصال مصر, اتصال VoIP مصر, إعداد مركز الاتصال, VPN Egypt, internet connectivity Egypt",
    ogTitle: "Call Center & VoIP Solutions Egypt - Fox Systems",
    ogDescription: "Complete Call Center & VoIP setup in Egypt, KSA, Kuwait. Grandstream, Cisco. CRM integration.",
    ogImage: "https://foxsystemstech.com/services/internet-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/services/internet",
    language: "en",
  },
  crm: {
    title: "CRM Systems Egypt | Implementation & Support | Fox Systems",
    description: "CRM implementation in Egypt, Saudi Arabia and Kuwait. Sales pipeline, customer management and automated follow-up, in Arabic and English. Free demo.",
    keywords: "CRM Egypt, CRM system Egypt, CRM software Egypt, نظام CRM مصر, تطبيق CRM مصر, CRM implementation Egypt, CRM provider Egypt, best CRM Egypt, CRM company Cairo, CRM Saudi Arabia, CRM Kuwait, CRM Middle East, نظام إدارة علاقات العملاء, sales CRM Egypt, customer management Egypt, ERP Egypt, Odoo Egypt, ERP implementation Egypt, شريك أودو مصر, custom software Egypt, business software Egypt, CRM pricing Egypt, أفضل CRM مصر, برنامج CRM مصر, إدارة العملاء مصر",
    ogTitle: "CRM Systems Egypt | Best CRM Implementation - Fox Systems",
    ogDescription: "CRM implementation in Egypt. Sales CRM, customer management, Arabic & English. Free demo.",
    ogImage: "https://foxsystemstech.com/services/crm-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/services/crm",
    language: "en",
  },
  hardware: {
    title: "IT Hardware Egypt | Servers, PCs & Networking | Fox Systems",
    description: "Servers, PCs, laptops and networking hardware in Egypt, Saudi Arabia and Kuwait. Dell, HP and Cisco, with professional setup and fast delivery.",
    keywords: "IT hardware Egypt, servers Egypt, خوادم مصر, business laptops Egypt, PCs Egypt, networking hardware Egypt, Dell Egypt, HP Egypt, server setup Egypt, hardware maintenance Egypt, IT equipment Cairo, networking devices Egypt, أجهزة تقنية مصر, كمبيوتر مصر, لابتوب أعمال مصر, server rental Egypt, hardware solutions Middle East",
    ogTitle: "IT Hardware Egypt | Servers, PCs, Laptops - Fox Systems",
    ogDescription: "Enterprise hardware solutions in Egypt, KSA, Kuwait. Servers, PCs, laptops. Fast delivery.",
    ogImage: "https://foxsystemstech.com/services/hardware-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/services/hardware",
    language: "en",
  },
  cybersecurity: {
    title: "Firewall Security Egypt | Sophos & Fortinet | Fox Systems",
    description: "Firewall and cybersecurity in Egypt, Saudi Arabia and Kuwait. Sophos and Fortinet partner: endpoint security, 24/7 monitoring, ransomware defence.",
    keywords: "firewall Egypt, جدار حماية مصر, Sophos Egypt, Fortinet Egypt, cybersecurity Egypt, أمن سيبراني مصر, network security Egypt, endpoint security Egypt, firewall installation Egypt, firewall Saudi Arabia, cybersecurity Kuwait, data protection Egypt, ransomware protection Egypt, firewall solutions Middle East, managed security Egypt, حماية الشبكة مصر, أمن المعلومات مصر, مزود Sophos مصر, حلول أمنية مصر, firewall price Egypt",
    ogTitle: "Firewall & Cybersecurity Egypt | Sophos, Fortinet",
    ogDescription: "Authorized Sophos & Fortinet partner in Egypt. Firewall, endpoint security, 24/7 monitoring.",
    ogImage: "https://foxsystemstech.com/services/cybersecurity-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/services/cybersecurity",
    language: "en",
  },
  infrastructure: {
    title: "Network & IT Infrastructure Egypt | Fox Systems",
    description: "Network and IT infrastructure in Egypt, Saudi Arabia and Kuwait. Structured cabling, data centres, server rooms and wireless, maintained 24/7.",
    keywords: "network Egypt, شبكات مصر, IT infrastructure Egypt, بنية تحتية مصر, structured cabling Egypt, network setup Egypt, data center Egypt, server room Egypt, network design Egypt, wifi Egypt, wireless solutions Egypt, network maintenance Egypt, infrastructure Saudi Arabia, network Kuwait, IT infrastructure Middle East, كابلات منظمة مصر, مركز بيانات مصر, إعداد شبكة مصر",
    ogTitle: "Network & IT Infrastructure Egypt - Fox Systems",
    ogDescription: "Complete network setup, structured cabling & data centers in Egypt, KSA, Kuwait.",
    ogImage: "https://foxsystemstech.com/services/infrastructure-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/services/infrastructure",
    language: "en",
  },
  "web-development": {
    title: "Website Development & SEO Egypt | Fox Systems",
    description: "Website development and SEO in Egypt, Saudi Arabia and Kuwait. Fast, mobile-ready, Google-optimised sites in Arabic and English. E-commerce and corporate.",
    keywords: "web development Egypt, website Egypt, تطوير مواقع مصر, SEO Egypt, تحسين محركات البحث مصر, website design Egypt, corporate website Egypt, e-commerce Egypt, UI/UX Egypt, mobile website Egypt, Google ranking Egypt, web developer Cairo, تصميم مواقع مصر, موقع إلكتروني مصر, web development Saudi Arabia, website Kuwait, SEO Middle East",
    ogTitle: "Website Development & SEO Egypt - Fox Systems",
    ogDescription: "Professional websites & SEO in Egypt. Google page 1 results. Arabic & English.",
    ogImage: "https://foxsystemstech.com/services/web-development-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/services/web-development",
    language: "en",
  },
  accounting: {
    title: "Accounting & Inventory Software for Shops | Fox Systems",
    description: "Accounting, sales, purchases and inventory system for shops and small companies in Egypt, KSA and Kuwait. Invoices, stock, credit sales and daily profit.",
    keywords: "accounting software for shops Egypt, inventory software Egypt, POS Egypt, sales and inventory system, retail accounting software, accounting software Saudi Arabia, inventory management Kuwait",
    ogTitle: "Accounting & Inventory Software for Shops - Fox Systems",
    ogDescription: "Sales, purchases, stock and daily profit in one system. Arabic and English.",
    ogImage: "https://foxsystemstech.com/services/crm-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/services/accounting",
    language: "en",
  },
};

export const arabicSEOConfigs: Record<string, SEOConfig> = {
  // Missing until 2026-09-20, which made /ar/articles serve a literal
  // <title>undefined</title>: Articles.tsx spreads arabicSEOConfigs.articles,
  // and spreading undefined yields an object with no title, description,
  // ogImage or language — so the page also fell back to lang="en" dir="ltr".
  articles: {
    title: "مقالات ورؤى تقنية | فوكس سيستمز",
    description: "مقالات وأدلة عملية عن أنظمة CRM، الأمن السيبراني، VoIP، الشبكات، والبنية التحتية لتكنولوجيا المعلومات في مصر والشرق الأوسط.",
    keywords: "مقالات فوكس سيستمز, نصائح CRM مصر, أدلة تقنية مصر, دليل الأمن السيبراني, دليل VoIP, مدونة تقنية مصر, مقالات تكنولوجيا المعلومات",
    ogTitle: "مقالات ورؤى تقنية - فوكس سيستمز",
    ogDescription: "أحدث المقالات والأدلة عن CRM وتكنولوجيا المعلومات في مصر والشرق الأوسط.",
    ogImage: "https://foxsystemstech.com/articles-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/articles",
    language: "ar",
  },
  home: {
    title: "أنظمة CRM وحلول تكنولوجيا المعلومات | فوكس سيستمز",
    description: "أنظمة CRM ومراكز اتصال وجدران حماية وVoIP وبنية تحتية في مصر والسعودية والكويت. أكثر من 300 عميل، أكثر من 16 سنة خبرة، ودعم 24/7.",
    keywords: "نظام CRM مصر, CRM مصر, شركة CRM مصر, تطبيق CRM مصر, برنامج CRM مصر, إدارة علاقات العملاء مصر, أفضل CRM مصر, نظام CRM السعودية, نظام CRM الكويت, نظام CRM الشرق الأوسط, فوكس سيستمز, Fox Systems مصر, مركز اتصال مصر, call center مصر, Grandstream مصر, Cisco مصر, VoIP مصر, جدار حماية مصر, Sophos مصر, Fortinet مصر, أمن سيبراني مصر, شبكات مصر, خوادم مصر, ERP مصر, Odoo مصر, بنية تحتية مصر, دعم تقني مصر, حلول IT مصر, شركة IT القاهرة, خدمات تقنية مصر, IT السعودية, IT الكويت, call center السعودية, CRM السعودية, جدار حماية السعودية",
    ogTitle: "فوكس سيستمز | أنظمة CRM وحلول IT في مصر والسعودية والكويت",
    ogDescription: "أنظمة CRM وحلول تقنية لمصر والخليج. مراكز الاتصال، جدران الحماية، VoIP، شبكات. أكثر من 300 عميل.",
    ogImage: "https://foxsystemstech.com/og-image.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar",
    language: "ar",
  },
  services: {
    title: "خدمات فوكس سيستمز | CRM ومراكز الاتصال والشبكات",
    description: "أنظمة CRM، مراكز الاتصال وVoIP، جدران الحماية، ERP، الخوادم، الشبكات، وتطوير المواقع في مصر والسعودية والكويت.",
    keywords: "خدمات IT مصر, CRM مصر, مركز اتصال مصر, جدار حماية مصر, VoIP مصر, ERP مصر, خوادم مصر, شبكات مصر, IT السعودية, IT الكويت",
    ogTitle: "خدمات فوكس سيستمز - IT والـ CRM في مصر والشرق الأوسط",
    ogDescription: "حلول تكنولوجيا المعلومات الشاملة: CRM، مراكز الاتصال، جدران الحماية، VoIP في مصر والسعودية والكويت",
    ogImage: "https://foxsystemstech.com/services-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services",
    language: "ar",
  },
  contact: {
    title: "اتصل بـ فوكس سيستمز | عرض CRM مجاني | مصر، السعودية، الكويت",
    description: "اتصل بـ فوكس سيستمز للحصول على عرض CRM مجاني، أو استفسر عن مراكز الاتصال، جدران الحماية، VoIP، والشبكات. نخدم مصر والسعودية والكويت والشرق الأوسط.",
    keywords: "اتصل فوكس سيستمز, CRM مصر عرض مجاني, دعم IT مصر, استشارة CRM, شركة IT القاهرة",
    ogTitle: "اتصل بنا - فوكس سيستمز",
    ogDescription: "احصل على عرض CRM مجاني أو استفسر عن خدماتنا في مصر والشرق الأوسط",
    ogImage: "https://foxsystemstech.com/contact-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/contact",
    language: "ar",
  },
  crm: {
    title: "نظام CRM مصر | التطبيق والدعم | فوكس سيستمز",
    description: "تطبيق أنظمة CRM في مصر والسعودية والكويت. إدارة العملاء، قمع المبيعات، متابعة تلقائية، وتقارير فورية. واجهة عربية وإنجليزية.",
    keywords: "نظام CRM مصر, CRM مصر, تطبيق CRM مصر, برنامج CRM مصر, أفضل CRM مصر, شركة CRM مصر, إدارة علاقات العملاء مصر, CRM السعودية, CRM الكويت, CRM الشرق الأوسط, ERP مصر, Odoo مصر, برمجيات مصر, أتمتة مبيعات مصر",
    ogTitle: "نظام CRM مصر | أفضل تطبيق CRM - فوكس سيستمز",
    ogDescription: "تطبيق أنظمة CRM في مصر. عرض مجاني. واجهة عربية.",
    ogImage: "https://foxsystemstech.com/services/crm-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services/crm",
    language: "ar",
  },
  internet: {
    title: "مركز اتصال مصر | VoIP | Grandstream | فوكس سيستمز",
    description: "إعداد مركز اتصال كامل في مصر والسعودية والكويت. Grandstream، Cisco، تكامل CRM، IVR، تسجيل مكالمات. VoIP، خطوط مؤجرة، VPN. دعم 24/7.",
    keywords: "مركز اتصال مصر, call center مصر, VoIP مصر, Grandstream مصر, Cisco VoIP مصر, إعداد مركز اتصال, تكامل CRM مركز الاتصال, خط مؤجر مصر, VPN مصر, اتصال مصر",
    ogTitle: "مركز اتصال وVoIP مصر - فوكس سيستمز",
    ogDescription: "إعداد مركز اتصال كامل مع VoIP وCRM في مصر والسعودية والكويت",
    ogImage: "https://foxsystemstech.com/services/internet-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services/internet",
    language: "ar",
  },
  hardware: {
    title: "أجهزة IT مصر | خوادم، كمبيوتر، لابتوب | فوكس سيستمز",
    description: "خوادم من فئة المؤسسات، أجهزة كمبيوتر، ولابتوب في مصر والسعودية والكويت. Dell، HP. تركيب وصيانة احترافية. أسعار تنافسية.",
    keywords: "خوادم مصر, أجهزة IT مصر, لابتوب مصر, كمبيوتر مصر, Dell مصر, HP مصر, أجهزة شبكات مصر, صيانة كمبيوتر مصر",
    ogTitle: "أجهزة IT مصر | خوادم ولابتوب - فوكس سيستمز",
    ogDescription: "خوادم وأجهزة كمبيوتر ولابتوب في مصر والسعودية والكويت. أسعار تنافسية.",
    ogImage: "https://foxsystemstech.com/services/hardware-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services/hardware",
    language: "ar",
  },
  cybersecurity: {
    title: "جدار حماية مصر | Sophos وFortinet | فوكس سيستمز",
    description: "شريك معتمد Sophos وFortinet في مصر. تركيب جدران الحماية، أمن النقاط النهائية، مراقبة 24/7، حماية من الفدية. نخدم مصر والسعودية والكويت.",
    keywords: "جدار حماية مصر, Sophos مصر, Fortinet مصر, أمن سيبراني مصر, حماية الشبكة مصر, firewall مصر, أمن المعلومات مصر, مزود Sophos مصر, تركيب Fortinet مصر, حلول أمنية مصر",
    ogTitle: "جدار حماية وأمن سيبراني مصر | Sophos Fortinet - فوكس سيستمز",
    ogDescription: "شريك Sophos وFortinet المعتمد في مصر. جدران الحماية وأمن سيبراني للمؤسسات.",
    ogImage: "https://foxsystemstech.com/services/cybersecurity-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services/cybersecurity",
    language: "ar",
  },
  infrastructure: {
    title: "شبكات وبنية تحتية IT مصر | كابلات منظمة | فوكس سيستمز",
    description: "إعداد شبكات كامل وبنية تحتية لتقنية المعلومات في مصر والسعودية والكويت. كابلات منظمة، مراكز بيانات، غرف خوادم، شبكات لاسلكية. تركيب وصيانة احترافية.",
    keywords: "شبكات مصر, بنية تحتية IT مصر, كابلات منظمة مصر, مركز بيانات مصر, إعداد شبكة مصر, غرفة خوادم مصر, شبكة لاسلكية مصر, صيانة شبكات مصر",
    ogTitle: "شبكات وبنية تحتية IT مصر - فوكس سيستمز",
    ogDescription: "إعداد شبكات كامل وكابلات منظمة ومراكز بيانات في مصر والسعودية والكويت",
    ogImage: "https://foxsystemstech.com/services/infrastructure-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services/infrastructure",
    language: "ar",
  },
  "web-development": {
    title: "تطوير مواقع مصر | SEO | الصفحة الأولى جوجل | فوكس سيستمز",
    description: "تطوير مواقع وتحسين محركات البحث في مصر والسعودية والكويت. عربي وإنجليزي، تجارة إلكترونية ومواقع شركات وصفحات هبوط.",
    keywords: "تطوير مواقع مصر, تصميم مواقع مصر, SEO مصر, موقع إلكتروني مصر, الصفحة الأولى جوجل مصر, تحسين محركات البحث مصر, تجارة إلكترونية مصر, تصميم موقع القاهرة",
    ogTitle: "تطوير مواقع وSEO مصر - فوكس سيستمز",
    ogDescription: "مواقع احترافية وSEO للظهور في الصفحة الأولى من جوجل. عربي وإنجليزي.",
    ogImage: "https://foxsystemstech.com/services/web-development-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services/web-development",
    language: "ar",
  },
  accounting: {
    title: "برنامج حسابات للمحلات | مبيعات ومشتريات ومخازن | فوكس",
    description: "برنامج حسابات ومبيعات ومشتريات ومخازن للمحلات والشركات الصغيرة في مصر والسعودية والكويت: فواتير ومخزون وبيع آجل وربح اليوم الحقيقي.",
    keywords: "برنامج حسابات للمحلات, برنامج حسابات محل, برنامج مبيعات ومشتريات ومخازن, برنامج مخازن, برنامج كاشير, برنامج حسابات شركات, برنامج محاسبي مصر, برنامج حسابات السعودية",
    ogTitle: "برنامج حسابات ومخازن للمحلات - فوكس سيستمز",
    ogDescription: "المبيعات والمشتريات والمخزون وربح اليوم في نظام واحد. عربي وإنجليزي.",
    ogImage: "https://foxsystemstech.com/services/crm-og.jpg",
    canonicalUrl: "https://foxsystemstech.com/ar/services/accounting",
    language: "ar",
  },
};

export function updateMetaTags(config: SEOConfig) {
  if (typeof document === 'undefined') return;

  document.title = config.title;
  
  const metaTags: Record<string, string> = {
    'description': config.description,
    'keywords': config.keywords,
    'og:title': config.ogTitle,
    'og:description': config.ogDescription,
    'og:image': config.ogImage,
    'og:image:alt': config.ogTitle,
    'og:url': config.canonicalUrl,
    'og:type': config.ogType ?? 'website',
    ...(config.ogType === 'article' && config.publishedTime
      ? { 'article:published_time': config.publishedTime, 'article:publisher': 'Fox Systems' }
      : {}),
    'og:site_name': 'Fox Systems',
    'og:locale': config.language === 'ar' ? 'ar_EG' : 'en_US',
    'og:locale:alternate': config.language === 'ar' ? 'en_US' : 'ar_EG',
    'twitter:title': config.ogTitle,
    'twitter:description': config.ogDescription,
    'twitter:image': config.ogImage,
    'twitter:image:alt': config.ogTitle,
    'twitter:card': 'summary_large_image',
    'twitter:site': '@Fox_systemsinfo',
    'twitter:creator': '@Fox_systemsinfo',
    'robots': 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    'googlebot': 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    'bingbot': 'index, follow',
    'author': 'Fox Systems',
    'publisher': 'Fox Systems',
    'geo.region': 'EG-C',
    'geo.placename': 'Maadi, Cairo',
    'geo.position': '29.9603;31.2569',
    'ICBM': '29.9603, 31.2569',
    'rating': 'general',
    'distribution': 'global',
    'revisit-after': '3 days',
    'theme-color': '#1d4ed8',
  };

  Object.entries(metaTags).forEach(([name, content]) => {
    let element = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
    if (!element) {
      element = document.createElement('meta');
      // Open Graph and its article:* extension are read from `property`;
      // emitting article:published_time as `name` makes Facebook ignore it.
      if (name.startsWith('og:') || name.startsWith('article:')) {
        element.setAttribute('property', name);
      } else {
        element.setAttribute('name', name);
      }
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  });

  // Language
  document.documentElement.lang = config.language === 'ar' ? 'ar' : 'en';
  if (config.language === 'ar') {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', config.canonicalUrl);
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  });
}

export function generateOrganizationSchema() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Fox Systems",
    "alternateName": ["Fox Systems Egypt", "فوكس سيستمز", "Fox Systems Tech"],
    "url": "https://foxsystemstech.com",
    "logo": "https://foxsystemstech.com/logo.jpg",
    "description": "Egypt's leading CRM implementation and IT solutions company. Specializing in CRM systems, Call Center setup, Firewall security (Sophos, Fortinet), VoIP (Grandstream, Cisco), network infrastructure, ERP, and IT support across Egypt, Saudi Arabia, and Kuwait.",
    "telephone": "+201038450546",
    "email": "support@foxsystemstech.com",
    "foundingDate": "2010",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "8 Badr Street, Maadi",
      "addressLocality": "Maadi",
      "addressRegion": "Cairo Governorate",
      "postalCode": "11728",
      "addressCountry": "EG"
    },
    "areaServed": [
      { "@type": "Country", "name": "Egypt" },
      { "@type": "Country", "name": "Saudi Arabia" },
      { "@type": "Country", "name": "Kuwait" },
      { "@type": "Country", "name": "United Arab Emirates" },
      { "@type": "Country", "name": "Bahrain" },
      { "@type": "Country", "name": "Qatar" },
      { "@type": "Country", "name": "Oman" }
    ],
    "knowsAbout": [
      "CRM Systems", "Customer Relationship Management", "Call Center Solutions",
      "VoIP", "Firewall Security", "Sophos", "Fortinet", "Grandstream",
      "Network Infrastructure", "IT Solutions", "Cybersecurity", "ERP", "Odoo",
      "نظام CRM", "مراكز الاتصال", "جدران الحماية", "الشبكات"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "IT Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "CRM System Implementation" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Call Center Setup" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Firewall & Cybersecurity" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "VoIP Solutions" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Network Infrastructure" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "ERP Implementation" } }
      ]
    },
    "sameAs": SOCIAL_PROFILES
  });
}

export function generateWebSiteSchema() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Fox Systems",
    "url": "https://foxsystemstech.com",
    "inLanguage": ["en", "ar"],
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://foxsystemstech.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  });
}

export function generateServiceSchema(name: string, description: string, url: string) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "description": description,
    "provider": {
      "@type": "Organization",
      "name": "Fox Systems",
      "url": "https://foxsystemstech.com"
    },
    "url": url,
    "areaServed": [
      { "@type": "Country", "name": "Egypt" },
      { "@type": "Country", "name": "Saudi Arabia" },
      { "@type": "Country", "name": "Kuwait" }
    ]
  });
}

export function generateLocalBusinessSchema() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "ITService"],
    "@id": "https://foxsystemstech.com/#localbusiness",
    "name": "Fox Systems",
    "alternateName": ["Fox Systems Egypt", "فوكس سيستمز", "Fox Systems Tech", "Fox Systems Technology"],
    "description": "Egypt's leading IT solutions company specialising in CRM implementation, Call Center setup, cybersecurity (Sophos & Fortinet), VoIP systems (Grandstream & Cisco), network infrastructure, ERP (Odoo), and 24/7 IT support across Egypt, Saudi Arabia and Kuwait.",
    "image": [
      "https://foxsystemstech.com/logo.jpg",
      "https://foxsystemstech.com/office.jpg",
      "https://foxsystemstech.com/team.jpg"
    ],
    "logo": {
      "@type": "ImageObject",
      "url": "https://foxsystemstech.com/logo.jpg",
      "width": 400,
      "height": 120
    },
    "url": "https://foxsystemstech.com",
    "telephone": "+201038450546",
    "email": "support@foxsystemstech.com",
    "foundingDate": "2010",
    "numberOfEmployees": { "@type": "QuantitativeValue", "value": 50 },
    "priceRange": "$$",
    "currenciesAccepted": "EGP, SAR, KWD, USD",
    "paymentAccepted": "Cash, Bank Transfer, Cheque",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "8 Badr Street, Maadi",
      "addressLocality": "Maadi",
      "addressRegion": "Cairo Governorate",
      "postalCode": "11728",
      "addressCountry": "EG"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 29.9603,
      "longitude": 31.2569
    },
    "hasMap": "https://share.google/LopyMBpAWpevaXxJc",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday","Monday","Tuesday","Wednesday","Thursday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday"],
        "opens": "10:00",
        "closes": "15:00"
      }
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+201038450546",
        "contactType": "sales",
        "availableLanguage": ["Arabic", "English"],
        "areaServed": ["EG", "SA", "KW", "AE", "BH", "QA", "OM"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+201038450546",
        "contactType": "technical support",
        "hoursAvailable": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "availableLanguage": ["Arabic", "English"]
      }
    ],
    "areaServed": [
      { "@type": "Country", "name": "Egypt" },
      { "@type": "Country", "name": "Saudi Arabia" },
      { "@type": "Country", "name": "Kuwait" },
      { "@type": "Country", "name": "United Arab Emirates" },
      { "@type": "Country", "name": "Bahrain" },
      { "@type": "Country", "name": "Qatar" },
      { "@type": "Country", "name": "Oman" },
      { "@type": "City", "name": "Cairo" },
      { "@type": "City", "name": "Alexandria" },
      { "@type": "City", "name": "Riyadh" },
      { "@type": "City", "name": "Kuwait City" }
    ],
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 29.9603, "longitude": 31.2569 },
      "geoRadius": "5000000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "IT Solutions & Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "CRM Implementation", "description": "Full CRM deployment, customisation, data migration, training and Arabic language support" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Call Center Setup", "description": "Grandstream and Cisco UCCE call centre deployment with IVR in Arabic and English" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Firewall & Cybersecurity", "description": "Fortinet FortiGate and Sophos firewall installation with 24/7 SOC monitoring" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "VoIP Systems", "description": "Grandstream and Cisco VoIP system installation and configuration" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Network Infrastructure", "description": "Structured cabling, Cisco Meraki Wi-Fi, and enterprise network design" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "ERP Implementation", "description": "Odoo ERP deployment for manufacturing, retail, and service industries" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "IT Support Contracts", "description": "Annual IT support contracts with 4-hour SLA and 24/7 remote monitoring" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Hardware Supply", "description": "Dell, HP, Cisco, Grandstream, Fortinet, and Sophos authorised supply and installation" } }
      ]
    },
    // No aggregateRating or review here on purpose: Google's structured-data
    // policy forbids self-serving review markup that isn't backed by reviews
    // real customers left, and the penalty lands on the whole domain. Wire this
    // up to Google Business Profile reviews if you want stars in the SERP.
    "sameAs": SOCIAL_PROFILES,
    "knowsAbout": [
      "CRM Systems", "Customer Relationship Management", "Call Center Solutions",
      "VoIP", "Firewall Security", "Sophos", "Fortinet", "Grandstream", "Cisco",
      "Network Infrastructure", "IT Solutions", "Cybersecurity", "ERP", "Odoo",
      "Structured Cabling", "Cisco Meraki", "IT Support Contracts", "NOC Monitoring",
      "نظام CRM", "مراكز الاتصال", "جدران الحماية", "الشبكات", "الأمن السيبراني"
    ]
  });
}

export function generateFAQSchema(faqs: Array<{ q: string; a: string }>) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  });
}

export function generateArticleSchema(
  article: { title: string; description?: string; subtitle?: string; image: string; date: string; author: string; url?: string },
  url?: string
) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description || article.subtitle || article.title,
    "image": article.image,
    "datePublished": article.date,
    "dateModified": article.date,
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Fox Systems",
      "logo": {
        "@type": "ImageObject",
        "url": "https://foxsystemstech.com/logo.jpg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url || article.url
    }
  });
}
