import React from "react";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HomeHero from "@/components/home/HomeHero";
import HomeEvidence from "@/components/home/HomeEvidence";
import HomePositioning from "@/components/home/HomePositioning";
import HomeCapabilities from "@/components/home/HomeCapabilities";
import TrackedOutcomeLink from "@/components/home/TrackedOutcomeLink";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/page-metadata";
import { homeServiceCatalogJsonLd, webPageJsonLd } from "@/lib/structured-data";

type Props = {
  params: Promise<{ locale: string }>;
};

function LaneIcon({
  type,
}: {
  type: "customers" | "operations" | "technology" | "security";
}) {
  if (type === "security") {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="h-12 w-12 shrink-0" aria-hidden="true">
        <path
          d="M28 7L44 13V26.5C44 36.2 37.6 44.6 28 48.5C18.4 44.6 12 36.2 12 26.5V13L28 7Z"
          stroke="#00bcd4"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M21.5 27.5L26 32L35 22.5"
          stroke="#eab308"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "customers") {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="h-12 w-12 shrink-0" aria-hidden="true">
        <rect x="10" y="34" width="8" height="12" rx="1.5" fill="#00bcd4" />
        <rect x="23" y="27" width="8" height="19" rx="1.5" fill="#00bcd4" />
        <rect x="36" y="19" width="8" height="27" rx="1.5" fill="#00bcd4" />
        <path
          d="M11 26C20 25 29 20 40 10"
          stroke="#eab308"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M33 10H40.5V17.5"
          stroke="#eab308"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "operations") {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="h-12 w-12 shrink-0" aria-hidden="true">
        <path
          d="M28 11.5L31 15.2C32.4 15.5 33.7 16 34.9 16.8L39.5 15.6L42.8 18.9L41.6 23.5C42.4 24.7 42.9 26 43.2 27.4L46.9 30.4L46.9 35L42.5 36.7C42 38 41.3 39.2 40.4 40.3L41.1 45L37.5 47.6L33.2 45.7C31.8 46.2 30.4 46.5 28.9 46.6L26.2 50.5H21.6L19.6 46.3C18.2 45.8 16.9 45.2 15.8 44.3L11.2 45.1L8.5 41.5L10.3 37.2C9.7 35.9 9.3 34.5 9.1 33L5.5 30.2V25.6L9.7 23.7C10.2 22.3 10.9 21 11.8 19.9L11 15.2L14.6 12.6L18.9 14.5C20.2 14 21.6 13.7 23.1 13.6L25.8 9.5H28V11.5Z"
          stroke="#00bcd4"
          strokeWidth="2.8"
          strokeLinejoin="round"
          transform="translate(1.5 -1.5) scale(0.95)"
        />
        <circle cx="28" cy="28" r="8.5" stroke="#eab308" strokeWidth="3.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 56 56" fill="none" className="h-12 w-12 shrink-0" aria-hidden="true">
      <rect
        x="11"
        y="13"
        width="34"
        height="24"
        rx="3"
        stroke="#00bcd4"
        strokeWidth="3"
      />
      <path
        d="M6 41H50"
        stroke="#00bcd4"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M22 25.5L26.2 29.8L35 20.5"
        stroke="#eab308"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReviewIcon({
  type,
}: {
  type: "conversion" | "visibility" | "communications" | "automation" | "technology";
}) {
  if (type === "conversion") {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
        <circle cx="19" cy="21" r="11" stroke="#00bcd4" strokeWidth="2.6" />
        <circle cx="19" cy="21" r="5.5" stroke="#00bcd4" strokeWidth="2.4" />
        <path
          d="M20 20L32 8"
          stroke="#eab308"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M27.5 8H32V12.5"
          stroke="#eab308"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "visibility") {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
        <rect x="6" y="8" width="28" height="19" rx="2.5" stroke="#00bcd4" strokeWidth="2.5" />
        <path d="M16 32H24M20 27V32" stroke="#00bcd4" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 14.5H28M12 19.5H22" stroke="#eab308" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "communications") {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          d="M8 19C8 12.9 13.4 8 20 8C26.6 8 32 12.9 32 19C32 25.1 26.6 30 20 30C18.1 30 16.3 29.6 14.7 28.9L8.5 31.5L10.4 26C8.9 24 8 21.6 8 19Z"
          stroke="#00bcd4"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="15" cy="19" r="1.8" fill="#eab308" />
        <circle cx="20" cy="19" r="1.8" fill="#eab308" />
        <circle cx="25" cy="19" r="1.8" fill="#eab308" />
      </svg>
    );
  }
  if (type === "automation") {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
        <rect x="15.5" y="7" width="9" height="7" rx="1.5" stroke="#eab308" strokeWidth="2.5" />
        <rect x="7" y="25" width="9" height="7" rx="1.5" stroke="#00bcd4" strokeWidth="2.5" />
        <rect x="24" y="25" width="9" height="7" rx="1.5" stroke="#00bcd4" strokeWidth="2.5" />
        <path
          d="M20 14V19.5M11.5 25V19.5H28.5V25"
          stroke="#00bcd4"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
      <path
        d="M20 8L32 14.5L20 21L8 14.5L20 8Z"
        stroke="#eab308"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 20.5L20 27L32 20.5"
        stroke="#00bcd4"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 26.5L20 33L32 26.5"
        stroke="#00bcd4"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


const content = {
  en: {
    assessmentLink: "Prefer to explore on your own? Take the 5-minute assessment.",
    trust: ["30+ years of experience", "Needs-led guidance", "Implementation support"],
    outcomesTitle: "What would you like to improve?",
    outcomesIntro:
      "Start with a problem you recognize. We’ll help you figure out what to change first.",
    lanes: [
      {
        icon: "customers" as const,
        line1: "Attract more",
        line2: "customers",
        body: "“People find our website, but too few reach out.”",
        href: {
          pathname: "/solutions/need/[groupId]" as const,
          params: { groupId: "growth-visibility" },
        },
      },
      {
        icon: "operations" as const,
        line1: "Improve how",
        line2: "work gets done",
        body: "“Our team spends too much time on manual follow-up. We need a customer portal that connects to the tools we already use.”",
        href: {
          pathname: "/solutions/need/[groupId]" as const,
          params: { groupId: "automation-ai" },
        },
      },
      {
        icon: "technology" as const,
        line1: "Choose technology",
        line2: "with confidence",
        body: "“We need to replace our phone or contact centre system.”",
        href: "/services/technology-advisory" as const,
      },
      {
        icon: "security" as const,
        line1: "Protect your data",
        line2: "and manage risk",
        body: "“A customer is asking how we protect their data, and we’re unsure what to show them.”",
        href: "/services/business-technology-risk" as const,
      },
    ],
    storyEyebrow: "Illustrative customer situation",
    storyTitle: "When new inquiries don’t turn into reliable follow-up",
    storySituation:
      "A growing service business receives inquiries through its website, phone, and email. Staff are busy, ownership of the next step is unclear, and some prospects wait too long for a response.",
    storyAction:
      "Map how inquiries move through the business, find where they stall, and recommend practical changes to the website, communications, and follow-up process. Where it fits, connect the tools the team already uses.",
    storyOutcome:
      "Faster responses, fewer missed handoffs, and a clearer view of what happens to each inquiry.",
    storyMeasure:
      "Track time to first response, completed follow-ups, and the share of inquiries that become meetings or opportunities.",
    storyCta: "Talk through a challenge like this",
    storyNote:
      "This is an illustrative situation, not a client case study. The recommended work depends on each business’s needs.",
    processEyebrow: "How ROALLA helps",
    processTitle: "From business pressure to practical progress",
    steps: [
      {
        num: "01",
        title: "Understand what needs to change",
        body: "Start with the business problem, the people affected, and the result you need.",
      },
      {
        num: "02",
        title: "Choose a path that fits",
        body: "Compare options against your team, budget, existing systems, and timeline.",
      },
      {
        num: "03",
        title: "Put the change into practice",
        body: "Implement the agreed solution and review whether it is improving the outcome.",
      },
    ],
    reviewTitle: "Start with the question you need answered",
    offers: [
      {
        icon: "visibility" as const,
        title: "Will my website attract and convert customers?",
        href: "/services/search-ai-visibility",
      },
      {
        icon: "automation" as const,
        title: "Where can we remove repetitive work?",
        href: "/automation-opportunity-review",
      },
      {
        icon: "technology" as const,
        title: "Which technology fits my needs?",
        href: "/technology-decision-review",
      },
    ],
    moreReviewsLabel: "Other focused reviews",
    moreReviews: [
      { title: "Customer Conversion Review", href: "/services/customer-conversion-systems" },
      { title: "Communications Review", href: "/services/unified-communications-contact-centres-ai-employees" },
    ],
    finalTitle: "Tell us what you want to improve.",
    finalBody:
      "Share the challenge in your own words. ROALLA will review it and reply with a practical next step within one business day.",
    finalCta: "Get my practical next step",
    finalNote: "No obligation. A sentence or two is enough.",
  },
  fr: {
    assessmentLink: "Vous préférez explorer par vous-même? Faites l’évaluation de 5 minutes.",
    trust: ["Plus de 30 ans d’expérience", "Conseils axés sur vos besoins", "Soutien à la mise en œuvre"],
    outcomesTitle: "Qu’aimeriez-vous améliorer?",
    outcomesIntro:
      "Partez d’un problème que vous reconnaissez. Nous vous aiderons à déterminer quoi changer en premier.",
    lanes: [
      {
        icon: "customers" as const,
        line1: "Attirer plus",
        line2: "de clients",
        body: "« Les gens trouvent notre site, mais trop peu nous contactent. »",
        href: {
          pathname: "/solutions/need/[groupId]" as const,
          params: { groupId: "growth-visibility" },
        },
      },
      {
        icon: "operations" as const,
        line1: "Améliorer la façon",
        line2: "de travailler",
        body: "« Notre équipe passe trop de temps à faire les suivis à la main. Il nous faut un portail client qui s’intègre à nos outils actuels. »",
        href: {
          pathname: "/solutions/need/[groupId]" as const,
          params: { groupId: "automation-ai" },
        },
      },
      {
        icon: "technology" as const,
        line1: "Choisir la technologie",
        line2: "en confiance",
        body: "« Nous devons remplacer notre système téléphonique ou celui de notre centre de contact. »",
        href: "/services/technology-advisory" as const,
      },
      {
        icon: "security" as const,
        line1: "Protéger vos données",
        line2: "et gérer les risques",
        body: "« Un client nous demande comment nous protégeons ses données, et nous ne savons pas quoi lui présenter. »",
        href: "/services/business-technology-risk" as const,
      },
    ],
    storyEyebrow: "Situation client illustrative",
    storyTitle: "Quand les nouvelles demandes ne mènent pas à un suivi fiable",
    storySituation:
      "Une entreprise de services en croissance reçoit des demandes par son site, par téléphone et par courriel. L’équipe est occupée, le responsable de la prochaine étape n’est pas clair et certains prospects attendent trop longtemps.",
    storyAction:
      "Cartographier le parcours des demandes, repérer les blocages et recommander des changements pratiques au site, aux communications et au suivi. Au besoin, connecter les outils déjà utilisés par l’équipe.",
    storyOutcome:
      "Des réponses plus rapides, moins de transferts manqués et une meilleure visibilité sur le traitement de chaque demande.",
    storyMeasure:
      "Suivre le délai de première réponse, les suivis effectués et la proportion des demandes qui deviennent des rencontres ou des occasions d’affaires.",
    storyCta: "Parler d’un défi similaire",
    storyNote:
      "Il s’agit d’une situation illustrative, et non d’une étude de cas client. Les recommandations dépendent des besoins de chaque entreprise.",
    processEyebrow: "Comment ROALLA vous aide",
    processTitle: "De la pression d’affaires aux progrès concrets",
    steps: [
      {
        num: "01",
        title: "Comprendre ce qui doit changer",
        body: "Partir du problème d’affaires, des personnes concernées et du résultat recherché.",
      },
      {
        num: "02",
        title: "Choisir une approche adaptée",
        body: "Comparer les options selon votre équipe, votre budget, vos systèmes et vos délais.",
      },
      {
        num: "03",
        title: "Mettre le changement en pratique",
        body: "Mettre en œuvre la solution convenue et vérifier si elle améliore le résultat.",
      },
    ],
    reviewTitle: "Commencez par la question à laquelle vous devez répondre",
    offers: [
      {
        icon: "visibility" as const,
        title: "Mon site attire-t-il les bons clients et les convertit-il?",
        href: "/services/search-ai-visibility",
      },
      {
        icon: "automation" as const,
        title: "Où pouvons-nous éliminer le travail répétitif?",
        href: "/automation-opportunity-review",
      },
      {
        icon: "technology" as const,
        title: "Quelle technologie répond à mes besoins?",
        href: "/technology-decision-review",
      },
    ],
    moreReviewsLabel: "Autres revues ciblées",
    moreReviews: [
      { title: "Revue de conversion client", href: "/services/customer-conversion-systems" },
      { title: "Revue des communications", href: "/services/unified-communications-contact-centres-ai-employees" },
    ],
    finalTitle: "Dites-nous ce que vous souhaitez améliorer.",
    finalBody:
      "Décrivez le défi avec vos propres mots. ROALLA l’examinera et vous répondra avec une prochaine étape pratique dans un jour ouvrable.",
    finalCta: "Obtenir ma prochaine étape",
    finalNote: "Sans obligation. Une ou deux phrases suffisent.",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return buildPageMetadata({
    locale,
    path: "",
    title: t("metadataTitle"),
    description: t("metadataDescription"),
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const language = locale === "fr" ? "fr" : "en";
  const c = content[language];

  return (
    <div className="page-shell bg-slate-50 pb-24 font-sans lg:pb-0">
      <JsonLd
        data={[
          webPageJsonLd(locale, "", t("metadataTitle"), t("metadataDescription")),
          homeServiceCatalogJsonLd(locale),
        ]}
      />

      <HomeHero
        ctaOverrides={{
          primaryLabel: t("positioning.hero.primary"),
          primaryHref: { pathname: "/contact", query: { intent: "unsure", quick: "outcome", from_page: "/", conversion_source: "home_hero_outcome" } },
          secondaryLabel: t("positioning.hero.secondary"),
          secondaryHref: "#technology-providers",
          eyebrow: t("positioning.hero.eyebrow"),
          titleLine: t("positioning.hero.titleLine"),
          titleHighlight: t("positioning.hero.titleHighlight"),
          subtitle: t("positioning.hero.subtitle"),
          proofLine: t("positioning.hero.credibility"),
          tertiaryLabel: c.assessmentLink,
          tertiaryHref: "/assessment",
        }}
      />

      {/* Hero bottom trust strip */}
      <div className="border-t border-white/10 bg-slate-950 text-white">
        <style>{`
          @keyframes homeTrustPulse {
            0% { background-position: 100% 0; }
            100% { background-position: -100% 0; }
          }
          .home-trust-line {
            display: block;
            height: 2px;
            min-width: 2.5rem;
            flex: 1 1 2.5rem;
            border-radius: 9999px;
            background-color: #eab308;
            background-image: linear-gradient(
              90deg,
              #b45309 0%,
              #eab308 30%,
              #fff3a0 50%,
              #eab308 70%,
              #b45309 100%
            );
            background-size: 220% 100%;
            animation: homeTrustPulse 2.4s linear infinite;
          }
          .home-trust-line-reverse {
            animation-direction: reverse;
          }
          @media (prefers-reduced-motion: reduce) {
            .home-trust-line { animation: none; background-image: none; background-color: #eab308; }
          }
        `}</style>
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-6 py-4 sm:gap-6 sm:px-10 lg:px-12">
          <span className="home-trust-line" aria-hidden="true" />
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm font-medium text-slate-100">
            {c.trust.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span className="text-slate-300" aria-hidden="true">
                    •
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
          <span className="home-trust-line home-trust-line-reverse" aria-hidden="true" />
        </div>
      </div>

      <HomePositioning locale={locale} />

      {/* Outcome choices */}
      <section
        id="lanes"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 sm:px-10 sm:py-16 lg:px-12"
      >
        <div className="mb-7 max-w-3xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{c.outcomesTitle}</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">{c.outcomesIntro}</p>
          <div className="mt-3 h-[3px] w-14 rounded-full bg-[#00c4d4]" aria-hidden="true" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {c.lanes.map((lane) => (
            <TrackedOutcomeLink
              key={lane.line1}
              href={lane.href}
              analyticsLocation="home_outcome_lanes"
              locale={language}
              outcome={lane.icon}
              className="group flex min-h-full flex-col rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#00bcd4]/70 hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)] sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <LaneIcon type={lane.icon} />
                <ArrowRight className="h-5 w-5 shrink-0 text-[#00bcd4] transition group-hover:translate-x-1" />
              </div>
              <h3 className="mt-4 text-lg font-bold leading-snug text-slate-950">
                <span className="block">{lane.line1}</span>
                <span className="block">{lane.line2}</span>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{lane.body}</p>
            </TrackedOutcomeLink>
          ))}
        </div>
        <a href="#capabilities" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-cyan-800 underline underline-offset-4 hover:text-cyan-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800">
          {t("positioning.capabilitiesJump")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>

      <HomeEvidence locale={language} />
      <section className="border-y border-slate-200 bg-white px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="home-sovereignty-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-2xl border border-primary/20 bg-cyan-50/60 p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">{language === "fr" ? "Avant de choisir un fournisseur infonuagique" : "Before you choose a cloud provider"}</p>
            <h2 id="home-sovereignty-title" className="mt-2 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">{language === "fr" ? "Souveraineté numérique canadienne" : "Canadian digital sovereignty"}</h2>
            <p className="mt-2 leading-7 text-slate-700">{language === "fr" ? "Vérifiez où vont vos données, qui peut y accéder et ce qu’il faudrait pour les transférer si vous changez de fournisseur." : "Know where your data goes, who can access it, and what it would take to move it if you change providers."}</p>
          </div>
          <Link href="/services/canadian-digital-sovereignty" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark">
            {language === "fr" ? "Explorer la souveraineté numérique" : "Explore digital sovereignty"}<ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <HomeCapabilities locale={language} />

      {/* Customer example */}
      <section id="customer-example" className="scroll-mt-24 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="bg-slate-950 p-7 text-white sm:p-10 lg:p-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{c.storyEyebrow}</p>
                <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">{c.storyTitle}</h2>
                <p className="mt-5 text-sm leading-7 text-slate-300">{c.storySituation}</p>
                <Link href={{ pathname: "/contact", query: { intent: "unsure", quick: "outcome", from_page: "/", conversion_source: "home_example_outcome" } }} className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">
                  {c.storyCta}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid content-center gap-5 p-7 sm:p-10 lg:p-12">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-700">{language === "fr" ? "Ce que ROALLA ferait" : "What ROALLA would do"}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{c.storyAction}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-cyan-100 bg-cyan-50/70 p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-800">{language === "fr" ? "Résultat visé" : "Result to aim for"}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{c.storyOutcome}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-700">{language === "fr" ? "Comment le mesurer" : "How to measure it"}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{c.storyMeasure}</p>
                  </div>
                </div>
                <p className="text-xs leading-5 text-slate-500">{c.storyNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How ROALLA helps */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20 lg:px-12">
        <style>{`
          @keyframes homeStepPulse {
            0%, 34%, 100% {
              transform: translateY(0) scale(1);
              border-color: rgb(226 232 240);
              box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
            }
            10%, 24% {
              transform: translateY(-10px) scale(1.02);
              border-color: rgba(0, 188, 212, 0.7);
              box-shadow: 0 18px 38px rgba(0, 188, 212, 0.18);
            }
          }
          .home-step-tile {
            animation: homeStepPulse 6s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .home-step-tile { animation: none; }
          }
        `}</style>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">{c.processEyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{c.processTitle}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {c.steps.map((step, index) => (
            <article
              key={step.num}
              style={{ animationDelay: `${index * 2}s` }}
              className="home-step-tile rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:p-7"
            >
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-sm font-extrabold shadow-sm"
                style={{ backgroundColor: "#090e17", color: "#eab308" }}
              >
                {step.num}
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Focused starting points */}
      <section id="starting-points" className="bg-slate-100/80 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{c.reviewTitle}</h2>
          <div className="mt-2.5 h-[3px] w-14 rounded-full bg-[#00c4d4]" aria-hidden="true" />
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {c.offers.map((offer) => (
              <Link key={offer.href} href={offer.href} className="group flex min-h-36 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-[#00bcd4]/70 hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <div className="flex items-center gap-4">
                  <ReviewIcon type={offer.icon} />
                  <h3 className="text-base font-bold leading-snug text-slate-950">{offer.title}</h3>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#00bcd4] transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          <details className="mt-5 rounded-xl border border-slate-200 bg-white px-5 py-4">
            <summary className="cursor-pointer text-sm font-semibold text-slate-800">{c.moreReviewsLabel}</summary>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {c.moreReviews.map((review) => (
                <Link key={review.href} href={review.href} className="text-sm font-semibold text-cyan-800 underline decoration-cyan-700/40 underline-offset-4 hover:text-cyan-950">{review.title}</Link>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-950 px-6 py-16 text-center text-white sm:px-10 sm:py-20 lg:px-12">
        <h2 className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {c.finalTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-300">
          {c.finalBody}
        </p>
        <Link
          href={{ pathname: "/contact", query: { intent: "unsure", quick: "outcome", from_page: "/", conversion_source: "home_closing_outcome" } }}
          className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-cyan-300"
        >
          {c.finalCta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-3 text-sm text-slate-400">{c.finalNote}</p>
      </section>
    </div>
  );
}
