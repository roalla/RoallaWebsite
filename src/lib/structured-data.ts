import { CONTACT, OG_IMAGE, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { pageUrl } from "@/lib/page-metadata";

export function breadcrumbJsonLd(
  locale: string,
  items: { name: string; path?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path != null ? { item: pageUrl(locale, item.path) } : {}),
    })),
  };
}

export function useCaseItemListJsonLd(
  locale: string,
  name: string,
  items: readonly { id: string; name: string; description: string }[],
) {
  const page = pageUrl(locale, "/use-cases");

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${page}#${item.id}`,
      name: item.name,
      description: item.description,
    })),
  };
}

export function ecosystemItemListJsonLd(
  locale: string,
  name: string,
  items: readonly { id: string; name: string; description: string }[],
) {
  const page = pageUrl(locale, "/partners");

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${page}#${item.id}`,
      name: item.name,
      description: item.description,
    })),
  };
}

/** Places ROALLA actually serves. Burlington is home; delivery is Canada-wide and beyond. */
export const serviceAreaServed = [
  { "@type": "City", name: "Burlington" },
  { "@type": "AdministrativeArea", name: "Ontario" },
  { "@type": "Country", name: "Canada" },
  { "@type": "Place", name: "Worldwide" },
] as const;

const organizationServices = [
  ["Business website design", "/website-design"],
  ["SEO, AEO, and AI search visibility", "/services/search-ai-visibility"],
  ["AI agents for business", "/services/ai-agents"],
  ["Workflow automation and system integration", "/services/automation"],
  ["Custom apps, portals, and digital products", "/services/digital-products"],
  ["Customer conversion systems", "/services/customer-conversion-systems"],
  ["Cybersecurity, risk, and compliance", "/services/security-risk-compliance"],
  ["Unified communications and contact centres", "/services/unified-communications-contact-centres-ai-employees"],
  ["Team workshops", "/programs/workshops"],
  ["Business advisory", "/services/business-advisory"],
  ["Technology advisory and solution sourcing", "/services/technology-advisory"],
] as const;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Roalla Business Enablement Group",
  alternateName: ["ROALLA", "Roalla"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/apple-touch-icon.png`,
  },
  image: `${SITE_URL}${OG_IMAGE}`,
  description:
    "ROALLA, in Burlington, Ontario, designs websites, AI agents, automation, and search visibility for Canadian organizations and clients served worldwide.",
  slogan: "Business outcomes first. Practical solutions delivered.",
  email: CONTACT.email,
  telephone: CONTACT.phone,
  priceRange: "$$",
  areaServed: serviceAreaServed,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.3255,
    longitude: -79.799,
  },
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#steven-robin`,
    name: "Steven Robin",
    jobTitle: "Founder & Principal Consultant",
    url: `${SITE_URL}/en/about`,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "ROALLA services",
    itemListElement: organizationServices.map(([name, path]) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
        url: pageUrl("en", path),
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  },
  foundingDate: "1994",
  knowsAbout: [
    "website development",
    "digital product development",
    "client portal development",
    "workflow automation",
    "system integration",
    "AI workflow support",
    "agentic AI consulting",
    "AI agents for business",
    "AI agent development",
    "AI orchestration",
    "human-in-the-loop AI",
    "digital events",
    "business workshops",
    "Focus Circle workshop",
    "workload conversation workshop",
    "digital calm workshop",
    "decision hour workshop",
    "offer positioning workshop",
    "ideation workshop",
    "first offer workshop",
    "bilingual websites",
    "e-commerce websites",
    "digital transformation",
    "business enablement",
    "digital visibility optimization",
    "search engine optimization",
    "answer engine optimization",
    "generative engine optimization",
    "technical SEO",
    "structured data",
    "accessibility optimization",
    "conversion optimization",
    "Bill C-8",
    "CCSPA",
    "critical cyber systems readiness",
    "Canadian cybersecurity compliance",
    "security risk and compliance",
    "SOC 2 readiness",
  ],
  sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.youtube],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: CONTACT.phone,
    email: CONTACT.email,
    contactType: "sales",
    areaServed: serviceAreaServed,
    availableLanguage: ["English", "French"],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Burlington",
    addressRegion: "ON",
    addressCountry: "CA",
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Roalla Business Enablement Group",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: ["en-CA", "fr-CA"],
};

export function homeServiceCatalogJsonLd(locale: string) {
  const french = locale === "fr";
  const services = french
    ? [
        [
          "Sites Web et présence numérique",
          "Des parcours numériques conçus pour attirer, informer et convertir.",
        ],
        [
          "Applications et produits numériques",
          "Des portails, plateformes et services numériques qui créent des revenus, de la valeur client ou une capacité opérationnelle.",
        ],
        [
          "Automatisation et intégration",
          "Des flux connectés qui réduisent le travail manuel et améliorent les opérations.",
        ],
        [
          "ROALLA Agentic",
          "Des agents IA gouvernés, des flux agentiques, l’orchestration, les intégrations et les approbations humaines pour des résultats d’affaires concrets.",
        ],
        [
          "Optimisation de la visibilité numérique",
          "Des améliorations techniques, de contenu et de confiance qui soutiennent la découvrabilité.",
        ],
        [
          "Sécurité, risque et conformité",
          "Revues des écarts, remédiation priorisée, préparation à la conformité, recherche de sécurité gérée et soutien à la mise en œuvre.",
        ],
        [
          "Conseil d’affaires et technologique",
          "Direction, feuilles de route, recherche de solutions, décisions et mise en œuvre responsable.",
        ],
        [
          "Ateliers d'équipe",
          "Sessions sur demande : Cercle de concentration, La conversation sur la charge de travail, Calme numérique, L'heure de la décision, L'offre sur une page, La liste courte et La première offre. Aucun billet public.",
        ],
      ]
    : [
        [
          "Websites and Digital Presence",
          "Digital journeys designed to attract, educate, and convert.",
        ],
        [
          "Applications and Digital Products",
          "Portals, platforms, and digital services that create revenue, customer value, or operational capability.",
        ],
        [
          "Automation and Integration",
          "Connected workflows that reduce manual work and improve operations.",
        ],
        [
          "ROALLA Agentic",
          "Governed AI agents, agentic workflows, orchestration, integrations, and human approvals for practical business outcomes.",
        ],
        [
          "SEO, AEO, and AI search visibility",
          "Technical, content, and trust improvements that support discoverability in search and AI answers.",
        ],
        [
          "Security, Risk and Compliance",
          "Gap reviews, prioritized remediation, compliance readiness, managed-security sourcing, and implementation support.",
        ],
        [
          "Business and Technology Advisory",
          "Direction, roadmaps, solution sourcing, decision support, and accountable implementation.",
        ],
        [
          "Team Workshops",
          "Hosted sessions including Focus Circle, The Workload Conversation, Digital Calm, The Decision Hour, The Offer on One Page, The Shortlist, and The First Offer. No public tickets.",
        ],
      ];

  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: french ? "Services et solutions ROALLA" : "ROALLA services and solutions",
    url: pageUrl(locale, ""),
    itemListElement: services.map(([name, description]) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
        description,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  };
}

export function webPageJsonLd(
  locale: string,
  path: string,
  name: string,
  description: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: pageUrl(locale, path),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
  };
}

export function servicePageJsonLd({
  locale,
  path,
  name,
  description,
  serviceType,
  offers,
  faqs,
}: {
  locale: string;
  path: string;
  name: string;
  description: string;
  serviceType: string;
  offers: readonly { name: string; description: string }[];
  faqs: readonly { question: string; answer: string }[];
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      serviceType,
      description,
      url: pageUrl(locale, path),
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: serviceAreaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name,
        itemListElement: offers.map((offer) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", ...offer },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
}

type WorkshopSeoCopy = {
  title: string;
  metaDescription: string;
  path: string;
  audienceLine: string;
  promise: string;
  faqs: readonly { q: string; a: string }[];
};

/** Course, breadcrumb, and FAQ schema for a hosted workshop page. */
export function workshopPageJsonLd(locale: string, copy: WorkshopSeoCopy) {
  const url = pageUrl(locale, copy.path);
  const hosted = locale === "fr" ? "Sur demande. Aucun billet public." : "Hosted on request. No public tickets.";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: copy.title,
        description: copy.metaDescription,
        url,
        inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
        courseMode: ["onsite", "online"],
        provider: { "@id": `${SITE_URL}/#organization` },
        audience: { "@type": "Audience", audienceType: copy.audienceLine },
        about: copy.promise,
        offers: {
          "@type": "Offer",
          url: `${pageUrl(locale, "/contact")}?intent=workshop`,
          availability: "https://schema.org/InStock",
          description: hosted,
        },
      },
      breadcrumbJsonLd(locale, [
        { name: "ROALLA", path: "" },
        { name: locale === "fr" ? "Ateliers" : "Workshops", path: "/programs/workshops" },
        { name: copy.title },
      ]),
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function workshopsCatalogJsonLd(
  locale: string,
  courses: readonly { name: string; description: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: locale === "fr" ? "Ateliers ROALLA" : "ROALLA workshops",
    url: pageUrl(locale, "/programs/workshops"),
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: course.description,
        url: pageUrl(locale, course.path),
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  };
}

export function contactPageJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Roalla Business Enablement Group",
    url: pageUrl(locale, "/contact"),
    mainEntity: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

const SERVICE_INQUIRY_TYPES_EN = [
  "Website — new, redesign, conversion, booking, bilingual EN/FR, e-commerce, or ongoing support",
  "App or platform — internal tools, customer apps, client portals, marketplaces, IoT dashboards",
  "Integrations and automation — connect CRM, email, forms, and internal systems",
  "AI support — lead scoring, content workflows, custom models",
  "Digital events — booth kits, microsites, event apps, activations",
  "Programs and advisory — strategy, operations, team, data, innovation",
  "Workshops — Focus Circle, workload, digital calm, decisions, offers, ideation, first offers, plus custom branding, sales, and productivity sessions",
] as const;

const SERVICE_INQUIRY_TYPES_FR = [
  "Site Web — nouveau, refonte, conversion, réservation, bilingue EN/FR, commerce en ligne ou soutien continu",
  "Application ou plateforme — outils internes, apps client, portails, places de marché, tableaux de bord IoT",
  "Intégrations et automatisation — CRM, courriel, formulaires et systèmes internes",
  "Soutien IA — notation de leads, flux de contenu, modèles sur mesure",
  "Événements numériques — kits kiosque, microsites, apps événementielles, activations",
  "Programmes et conseil — stratégie, opérations, équipe, données, innovation",
  "Ateliers — Cercle de concentration, charge de travail, calme numérique, décisions, offres, idéation, première offre, plus sessions sur mesure",
] as const;

export function serviceInquiryPageJsonLd(
  locale: string,
  name: string,
  description: string,
) {
  const inquiryTypes =
    locale === "fr" ? SERVICE_INQUIRY_TYPES_FR : SERVICE_INQUIRY_TYPES_EN;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: pageUrl(locale, "/contact"),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    potentialAction: {
      "@type": "CommunicateAction",
      name:
        locale === "fr"
          ? "Soumettre une demande de service"
          : "Submit a service inquiry",
      target: pageUrl(locale, "/contact"),
    },
    mainEntity: {
      "@type": "ItemList",
      name:
        locale === "fr"
          ? "Types de demande de service"
          : "Service inquiry types",
      itemListElement: inquiryTypes.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item,
      })),
    },
  };
}

export function aboutPageJsonLd(locale: string, description: string) {
  const french = locale === "fr";

  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Roalla Business Enablement Group",
    description,
    url: pageUrl(locale, "/about"),
    mainEntity: { "@id": `${SITE_URL}/#organization` },
    about: [
      { "@id": `${SITE_URL}/#organization` },
      { "@id": `${SITE_URL}/#steven-robin` },
    ],
    inLanguage: french ? "fr-CA" : "en-CA",
  };
}

export function founderPersonJsonLd(locale: string, description: string) {
  const french = locale === "fr";

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#steven-robin`,
    name: "Steven Robin",
    jobTitle: french ? "Fondateur et conseiller principal" : "Founder & Principal Consultant",
    description,
    image: `${SITE_URL}/images/team/steven-robin-about.webp`,
    url: pageUrl(locale, "/about"),
    sameAs: ["https://www.linkedin.com/in/stevenrobin/"],
    worksFor: { "@id": `${SITE_URL}/#organization` },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Burlington",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    alumniOf: [
      { "@type": "Organization", name: "Bell Canada" },
      { "@type": "EducationalOrganization", name: "Schulich School of Business" },
      { "@type": "EducationalOrganization", name: "Ivey Business School" },
      { "@type": "EducationalOrganization", name: "Queen's University" },
      { "@type": "EducationalOrganization", name: "McMaster University" },
      { "@type": "EducationalOrganization", name: "The George Washington University School of Business" },
      { "@type": "EducationalOrganization", name: "Sheridan College" },
    ],
    hasCredential: [
      ["Google AI Professional Certificate", "Google"],
      ["Google Cybersecurity Professional Certificate", "Google"],
      ["Fortinet NSE 1", "Fortinet"],
      ["Fortinet NSE 2 Certified in Cybersecurity", "Fortinet"],
      ["Fortinet Certified Fundamentals in Cybersecurity", "Fortinet"],
      ["Contact Center Sales Certification", "Nextiva"],
      ["XBert AI Sales Certification", "Nextiva"],
      ["Microsoft Certified: Azure Fundamentals", "Microsoft"],
      ["AWS Certified Cloud Practitioner", "Amazon Web Services"],
      ["ITIL Foundation", "Pink Elephant"],
      ["ITIL Intermediate Certificate in Service Strategy", "PeopleCert"],
      ["ITIL Intermediate Certificate in Service Design", "PeopleCert"],
      ["ITIL Intermediate Certificate in Service Transition", "PeopleCert"],
      ["ITIL Intermediate Certificate in IT Continual Service Improvement", "PeopleCert"],
      ["Scrum Master Certification", "Udemy"],
      ["CompTIA A+", "CompTIA"],
      ["CompTIA Network+", "CompTIA"],
      ["CompTIA IT Operations Specialist", "CompTIA"],
      ["Bell Strategic Financial Analysis Program", "Ivey Business School Executive Education"],
      ["Managing Information Technology Projects", "The George Washington University School of Business and Public Management"],
      ["Workplace Mental Health Leadership Certificate", "Queen's University"],
      ["Board Member Executive Certification", "Institute of Management, Technology and Finance"],
    ].map(([name, issuer]) => ({
      "@type": "EducationalOccupationalCredential",
      name,
      recognizedBy: { "@type": "Organization", name: issuer },
    })),
    knowsLanguage: ["English", "French"],
    knowsAbout: [
      "AI assistants for business",
      "website development",
      "business transformation",
      "digital strategy",
      "technology strategy",
      "product development",
      "operations",
      "service management",
      "customer experience",
      "solution architecture",
      "workflow automation",
      "Bill C-8 readiness",
      "CCSPA",
      "cybersecurity governance",
      "security and compliance readiness",
    ],
    award: [
      "Bell Bravo Award",
      "Bell Business Markets President's Club",
      "Bell Unity Award",
      "Bell Excellence and Innovation Awards",
    ],
  };
}

export function articleJsonLd({
  locale,
  slug,
  title,
  description,
  datePublished,
  dateModified,
  image,
}: {
  locale: string;
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  const articleUrl = pageUrl(locale, `/insights/${slug}`);
  const imagePath = image ?? OG_IMAGE;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified ?? datePublished,
    image: imagePath.startsWith("http") ? imagePath : `${SITE_URL}${imagePath}`,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#steven-robin`,
      name: "Steven Robin",
      url: pageUrl(locale, "/about"),
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
  };
}

export function creativeWorkJsonLd({
  locale,
  slug,
  name,
  description,
  imageUrl,
  projectUrl,
}: {
  locale: string;
  slug: string;
  name: string;
  description: string;
  imageUrl?: string;
  projectUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url: projectUrl,
    image: imageUrl ? `${SITE_URL}${imageUrl}` : undefined,
    creator: { "@id": `${SITE_URL}/#organization` },
    isPartOf: {
      "@type": "WebPage",
      url: pageUrl(locale, `/services/portfolio/${slug}`),
    },
  };
}
