import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string }> };
const path = "/home-preview";

function GeometricButterfly({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bf-cyan-bright" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1ef2ff" />
          <stop offset="100%" stopColor="#00bcd4" />
        </linearGradient>
        <linearGradient id="bf-cyan-mid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d8e8" />
          <stop offset="100%" stopColor="#008ca3" />
        </linearGradient>
        <linearGradient id="bf-cyan-deep" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#009bb0" />
          <stop offset="100%" stopColor="#00576b" />
        </linearGradient>
        <linearGradient id="bf-cyan-dark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#006d80" />
          <stop offset="100%" stopColor="#003d4d" />
        </linearGradient>
        <filter id="bf-glow" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="14" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <g filter="url(#bf-glow)" opacity="0.22">
        <polygon points="210,165 36,24 62,155 152,188" fill="#00e5f2" />
        <polygon points="210,165 384,24 358,155 268,188" fill="#00e5f2" />
      </g>

      {/* Left Upper Wing */}
      <polygon points="36,24 148,88 106,124" fill="url(#bf-cyan-bright)" />
      <polygon points="36,24 106,124 62,155" fill="#00d4e4" />
      <polygon points="148,88 206,162 106,124" fill="url(#bf-cyan-mid)" />
      <polygon points="106,124 206,162 146,184" fill="url(#bf-cyan-deep)" />
      <polygon points="62,155 106,124 146,184" fill="#008ca0" />

      {/* Left Lower Wing */}
      <polygon points="146,184 206,168 182,238" fill="url(#bf-cyan-dark)" />
      <polygon points="146,184 182,238 118,224" fill="url(#bf-cyan-deep)" />
      <polygon points="118,224 182,238 148,308" fill="url(#bf-cyan-mid)" />
      <polygon points="118,224 148,308 98,278" fill="#00b4c8" />
      <polygon points="182,238 206,168 192,260" fill="#004d5e" />

      {/* Right Upper Wing */}
      <polygon points="384,24 272,88 314,124" fill="url(#bf-cyan-bright)" />
      <polygon points="384,24 314,124 358,155" fill="#00cfe0" />
      <polygon points="272,88 214,162 314,124" fill="url(#bf-cyan-mid)" />
      <polygon points="314,124 214,162 274,184" fill="url(#bf-cyan-deep)" />
      <polygon points="358,155 314,124 274,184" fill="#008396" />

      {/* Right Lower Wing */}
      <polygon points="274,184 214,168 238,238" fill="url(#bf-cyan-dark)" />
      <polygon points="274,184 238,238 302,224" fill="url(#bf-cyan-deep)" />
      <polygon points="302,224 238,238 272,308" fill="url(#bf-cyan-mid)" />
      <polygon points="302,224 272,308 322,278" fill="#00c4d6" />
      <polygon points="238,238 214,168 228,260" fill="#004d5e" />

      {/* Center Facet / Body */}
      <polygon points="210,138 216,166 210,192 204,166" fill="#003542" />
    </svg>
  );
}

function LaneIcon({ type }: { type: "customers" | "operations" | "technology" }) {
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
    titlePrefix: "Get found, respond faster,\nand operate with ",
    titleHighlight: "less friction.",
    metaTitle: "Get found, respond faster, and operate with less friction.",
    subtitle:
      "Practical websites, communications, automation, and technology guidance for growing businesses.",
    primary: "Find my best starting point",
    secondary: "See how we help",
    trust: [
      "Needs-led advice",
      "Practical implementation",
      "Canadian business support",
    ],
    lanes: [
      {
        icon: "customers" as const,
        line1: "Get more",
        line2: "customers",
        href: "/solutions/need/growth-visibility",
      },
      {
        icon: "operations" as const,
        line1: "Improve",
        line2: "operations",
        href: "/solutions/need/automation-ai",
      },
      {
        icon: "technology" as const,
        line1: "Choose",
        line2: "technology",
        href: "/services/technology-advisory",
      },
    ],
    reviewTitle: "Start with a focused review",
    offers: [
      {
        icon: "conversion" as const,
        title: "Customer Conversion Review",
        href: "/services/customer-conversion-systems",
      },
      {
        icon: "visibility" as const,
        title: "Website & Visibility Review",
        href: "/services/search-ai-visibility",
      },
      {
        icon: "communications" as const,
        title: "Communications Review",
        href: "/services/unified-communications-contact-centres-ai-employees",
      },
      {
        icon: "automation" as const,
        title: "Automation Opportunity Review",
        href: "/automation-opportunity-review",
      },
      {
        icon: "technology" as const,
        title: "Technology Decision Review",
        href: "/technology-decision-review",
      },
    ],
    proofEyebrow: "How ROALLA works",
    proofTitle: "A clear path from business pressure to working capability.",
    steps: [
      {
        num: "01",
        title: "Clarify the outcome",
        body: "Start with the friction or missed opportunity—not a vendor pitch.",
      },
      {
        num: "02",
        title: "Choose the right path",
        body: "Compare practical options against your real team, budget, and timeline.",
      },
      {
        num: "03",
        title: "Implement and improve",
        body: "Put working systems in place and measure what actually moves the needle.",
      },
    ],
    finalTitle: "Ready to decide what should happen next?",
    finalBody:
      "Tell us what is creating pressure, and we will reply with a practical starting point.",
    finalCta: "Start Here",
  },
  fr: {
    titlePrefix: "Soyez trouvé, répondez plus vite\net réduisez ",
    titleHighlight: "les frictions.",
    metaTitle: "Soyez trouvé, répondez plus vite et réduisez les frictions.",
    subtitle:
      "Sites web, communications, automatisation et conseils technologiques pratiques pour les entreprises en croissance.",
    primary: "Trouver mon meilleur point de départ",
    secondary: "Voir notre approche",
    trust: [
      "Conseils axés sur vos besoins",
      "Mise en œuvre pratique",
      "Soutien aux entreprises canadiennes",
    ],
    lanes: [
      {
        icon: "customers" as const,
        line1: "Gagner plus",
        line2: "de clients",
        href: "/solutions/need/growth-visibility",
      },
      {
        icon: "operations" as const,
        line1: "Améliorer",
        line2: "les opérations",
        href: "/solutions/need/automation-ai",
      },
      {
        icon: "technology" as const,
        line1: "Choisir la",
        line2: "technologie",
        href: "/services/technology-advisory",
      },
    ],
    reviewTitle: "Commencez par une revue ciblée",
    offers: [
      {
        icon: "conversion" as const,
        title: "Revue de conversion client",
        href: "/services/customer-conversion-systems",
      },
      {
        icon: "visibility" as const,
        title: "Revue du site et de la visibilité",
        href: "/services/search-ai-visibility",
      },
      {
        icon: "communications" as const,
        title: "Revue des communications",
        href: "/services/unified-communications-contact-centres-ai-employees",
      },
      {
        icon: "automation" as const,
        title: "Revue des occasions d’automatisation",
        href: "/automation-opportunity-review",
      },
      {
        icon: "technology" as const,
        title: "Revue de décision technologique",
        href: "/technology-decision-review",
      },
    ],
    proofEyebrow: "Notre façon de travailler",
    proofTitle: "Un parcours clair, de la pression d’affaires à la capacité opérationnelle.",
    steps: [
      {
        num: "01",
        title: "Clarifier le résultat",
        body: "Partez de votre pression opérationnelle, pas d’un argumentaire de fournisseur.",
      },
      {
        num: "02",
        title: "Choisir la bonne voie",
        body: "Comparez les options pratiques selon votre équipe, votre budget et vos délais.",
      },
      {
        num: "03",
        title: "Mettre en œuvre et améliorer",
        body: "Déployez des systèmes concrets et mesurez ce qui produit de vrais résultats.",
      },
    ],
    finalTitle: "Prêt à décider de la prochaine étape?",
    finalBody:
      "Décrivez ce qui crée de la pression et nous vous répondrons avec un point de départ pratique.",
    finalCta: "Commencer ici",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = content[locale === "fr" ? "fr" : "en"];
  return {
    ...buildPageMetadata({
      locale,
      path,
      title: `${c.metaTitle} | ROALLA Preview`,
      description: c.subtitle,
      ogTitle: `${c.metaTitle} | ROALLA`,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function HomePreview({ params }: Props) {
  const { locale } = await params;
  const c = content[locale === "fr" ? "fr" : "en"];

  return (
    <div className="page-shell bg-[#f8fafc] font-sans">
      <JsonLd
        data={[
          webPageJsonLd(locale, path, `${c.metaTitle} | ROALLA Preview`, c.subtitle),
          breadcrumbJsonLd(locale, [
            { name: locale === "fr" ? "Accueil" : "Home", path: "" },
            { name: "ROALLA Preview" },
          ]),
        ]}
      />

      {/* Dark Hero Section */}
      <section
        data-header-tone="dark"
        className="relative overflow-hidden bg-[#090e17] text-white"
      >
        {/* Diagonal teal light beams in bottom-right */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -bottom-24 right-0 h-[320px] w-[62%] -skew-y-12 opacity-40"
            style={{
              background:
                "linear-gradient(125deg, transparent 15%, rgba(0, 188, 212, 0.25) 55%, rgba(0, 216, 232, 0.55) 100%)",
            }}
          />
          <div
            className="absolute -bottom-10 right-16 h-[220px] w-[42%] -skew-y-[18deg] opacity-30"
            style={{
              background:
                "linear-gradient(110deg, transparent 10%, rgba(0, 160, 180, 0.35) 60%, rgba(0, 229, 242, 0.45) 100%)",
            }}
          />
          <div className="absolute right-[10%] top-[12%] h-72 w-72 rounded-full bg-[#00bcd4]/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-24 sm:px-10 lg:px-12 lg:pb-10 lg:pt-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="whitespace-pre-line text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                {c.titlePrefix}
                <span className="text-[#eab308]">{c.titleHighlight}</span>
              </h1>
              <div className="mt-5 h-[3px] w-14 rounded-full bg-[#00d2df]" aria-hidden="true" />
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200 sm:text-xl">
                {c.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/assessment"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#00c8d7] px-6 py-3.5 text-sm font-bold text-[#090e17] shadow-[0_6px_24px_rgba(0,200,215,0.28)] transition hover:bg-[#1ee2f0]"
                >
                  {c.primary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#starting-points"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-white/55 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  {c.secondary}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center lg:max-w-[430px]">
              <GeometricButterfly className="h-auto w-full drop-shadow-[0_14px_32px_rgba(0,200,215,0.22)]" />
            </div>
          </div>

          {/* Trust bar with flanking gold lines */}
          <div className="mt-10 flex items-center gap-5 pt-2">
            <div className="hidden h-[2px] flex-1 bg-gradient-to-r from-[#eab308]/85 to-[#eab308]/40 sm:block" />
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm font-medium text-slate-200">
              {c.trust.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span className="text-slate-400" aria-hidden="true">
                      •
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
            <div className="hidden h-[2px] flex-1 bg-gradient-to-l from-[#eab308]/85 to-[#eab308]/40 sm:block" />
          </div>
        </div>
      </section>

      {/* Three Primary Lane Cards */}
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <div className="grid gap-5 md:grid-cols-3">
          {c.lanes.map((lane) => (
            <a
              key={lane.href}
              href={`/${locale}${lane.href}`}
              className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white px-6 py-5 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#00bcd4]/70 hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)]"
            >
              <div className="flex items-center gap-5">
                <LaneIcon type={lane.icon} />
                <div className="h-11 w-px bg-slate-200" aria-hidden="true" />
                <h2 className="text-xl font-bold leading-snug text-slate-950">
                  <span className="block">{lane.line1}</span>
                  <span className="block">{lane.line2}</span>
                </h2>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#00bcd4] transition group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </section>

      {/* Start with a focused review */}
      <section
        id="starting-points"
        className="mx-auto max-w-7xl px-6 pb-16 pt-6 sm:px-10 lg:px-12"
      >
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          {c.reviewTitle}
        </h2>
        <div className="mt-2.5 h-[3px] w-14 rounded-full bg-[#00c4d4]" aria-hidden="true" />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {c.offers.map((offer) => (
            <a
              key={offer.href}
              href={`/${locale}${offer.href}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-[#00bcd4]/70 hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
            >
              <div className="flex flex-col gap-3">
                <ReviewIcon type={offer.icon} />
                <h3 className="text-[15px] font-bold leading-snug text-slate-950">
                  {offer.title}
                </h3>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#00bcd4] transition group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </section>

      {/* How ROALLA works */}
      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-10 lg:px-12">
        <div className="rounded-2xl bg-[#090e17] p-8 text-white lg:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00d2df]">
            {c.proofEyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl">
            {c.proofTitle}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {c.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5"
              >
                <span className="text-sm font-bold text-[#eab308]">{step.num}</span>
                <p className="mt-2.5 text-lg font-bold text-white">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.body}</p>
                <div className="mt-5 h-1 rounded-full bg-[#00c4d4]/70" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20 pt-2 text-center sm:px-10 lg:px-12">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          {c.finalTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-600">
          {c.finalBody}
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#00c8d7] px-6 py-3.5 text-sm font-bold text-[#090e17] shadow-sm transition hover:bg-[#1ee2f0]"
        >
          {c.finalCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
