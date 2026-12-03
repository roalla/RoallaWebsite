import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import { ConversionReviewCta } from "@/components/conversion/ConversionReviewLinks";
import { ConversionFollowUpMotion } from "@/components/motion/OperationalMotion";
import { buildPageMetadata } from "@/lib/page-metadata";
import { conversionEntry } from "@/lib/customer-conversion";
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from "@/lib/structured-data";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ entry?: string }>;
};
const path = "/services/customer-conversion-systems";

const copy = {
  en: {
    title: "Customer Conversion Systems",
    metadataTitle: "Customer Conversion Systems | ROALLA",
    metadataDescription:
      "Turn scattered contacts, conversations, and follow-ups into a measurable customer conversion system.",
    eyebrow: "Digital Enablement · Customer Conversion",
    heroTitle: "Turn scattered contacts into a measurable customer conversion system.",
    heroBody:
      "ROALLA helps you capture every opportunity, organize contacts, follow up consistently, and understand what turns interest into revenue.",
    estimateCta: "Estimate this review",
    secondaryCta: "View Digital Enablement",
    secondaryGrowthCta: "Back to Attract customers",
    frameworkEyebrow: "A practical operating model",
    frameworkTitle: "Connect the parts that make follow-up work.",
    frameworkBody:
      "Start with the systems and habits you already have. We connect the right pieces, add automation where it helps, and keep human conversation at the points that matter.",
    dependenciesEyebrow: "What we need to begin",
    dependencies: ["Contact data", "Consent and permissions", "Approved content", "CRM and booking access", "Reporting access"],
    offerEyebrow: "Recommended first step",
    offerTitle: "Customer Conversion Review",
    offerBody:
      "A focused review of how contacts enter your business, how they are tracked, and where follow-up is being lost. You receive a practical starting point for CRM, campaigns, measurement, and next actions.",
    includedLabel: "Included in this review",
    offerItems: [
      {
        title: "Current journey and contact-source map",
        what: "Where inquiries enter and where they stall.",
        why: "Shows the first leak to fix.",
      },
      {
        title: "CRM and pipeline recommendation",
        what: "Practical fields, stages, ownership, and next actions (keep / connect / simplify).",
        why: "Clarifies ownership before buying more tools.",
      },
      {
        title: "Follow-up and campaign pilot plan",
        what: "A small permission-based sequence sized to volume and consent.",
        why: "A first measurable action, not a deck.",
      },
      {
        title: "Measurement plan for response and conversion",
        what: "Response, meetings, pipeline movement, and source quality.",
        why: "Proves whether the pilot worked before larger spend.",
      },
    ],
    notIncludedLabel: "Not included",
    notIncludedBody:
      "CRM setup and running a campaign pilot—those are separate next steps you can estimate after the review.",
    timeline: "Typical timeline: 1–2 weeks",
    packagesEyebrow: "Ways to engage",
    packages: [
      ["Review", "Find the gaps", "Map your current customer journey and identify the first measurable improvements."],
      ["CRM foundation", "Create one source of truth", "Set up practical contact fields, stages, ownership, notes, and next actions."],
      ["Campaign pilot", "Follow up consistently", "Launch a small, permission-based campaign and measure the response."],
      ["Conversion system", "Improve over time", "Connect the workflow, reporting, and human process so the system keeps getting better."],
    ],
    finalTitle: "Make every conversation easier to continue.",
    finalBody:
      "Bring the tools you already use. ROALLA helps you decide what to keep, what to connect, and what to improve first.",
  },
  fr: {
    title: "Systèmes de conversion client",
    metadataTitle: "Systèmes de conversion client | ROALLA",
    metadataDescription:
      "Transformez les contacts, conversations et suivis dispersés en système de conversion mesurable.",
    eyebrow: "Accompagnement numérique · Conversion client",
    heroTitle: "Transformez vos contacts dispersés en système de conversion mesurable.",
    heroBody:
      "ROALLA vous aide à capter chaque occasion, organiser vos contacts, assurer les suivis et comprendre ce qui transforme l’intérêt en revenus.",
    estimateCta: "Estimer cette revue",
    secondaryCta: "Voir l’accompagnement numérique",
    secondaryGrowthCta: "Retour à Attirer plus de clients",
    frameworkEyebrow: "Un modèle de fonctionnement pratique",
    frameworkTitle: "Reliez les éléments qui rendent le suivi efficace.",
    frameworkBody:
      "Commencez avec les outils et habitudes déjà en place. Nous relions les bons éléments, automatisons ce qui aide et gardons l’échange humain aux moments importants.",
    dependenciesEyebrow: "Ce qu’il faut pour commencer",
    dependencies: ["Données de contacts", "Consentements et permissions", "Contenu approuvé", "Accès CRM et réservation", "Accès aux rapports"],
    offerEyebrow: "Première étape recommandée",
    offerTitle: "Revue de conversion client",
    offerBody:
      "Une revue ciblée de l’arrivée des contacts, de leur suivi et des points où les occasions se perdent. Vous recevez un point de départ concret pour le CRM, les campagnes, les mesures et les prochaines actions.",
    includedLabel: "Inclus dans cette revue",
    offerItems: [
      {
        title: "Carte du parcours et des sources de contacts",
        what: "Où les demandes entrent et où elles stagnent.",
        why: "Montre la première fuite à corriger.",
      },
      {
        title: "Recommandation CRM et pipeline",
        what: "Champs, étapes, responsabilités et prochaines actions (garder / relier / simplifier).",
        why: "Clarifie la responsabilité avant d’acheter plus d’outils.",
      },
      {
        title: "Plan pilote de suivi et de campagne",
        what: "Une petite séquence fondée sur le consentement, adaptée au volume.",
        why: "Une première action mesurable, pas un document.",
      },
      {
        title: "Plan de mesure des réponses et conversions",
        what: "Réponses, rencontres, mouvement du pipeline et qualité des sources.",
        why: "Prouve si le pilote a fonctionné avant un plus grand investissement.",
      },
    ],
    notIncludedLabel: "Non inclus",
    notIncludedBody:
      "La mise en place du CRM et l’exécution d’un pilote de campagne—ce sont des prochaines étapes distinctes que vous pouvez estimer après la revue.",
    timeline: "Délai habituel : 1 à 2 semaines",
    packagesEyebrow: "Façons de travailler ensemble",
    packages: [
      ["Revue", "Trouver les écarts", "Cartographier le parcours actuel et cibler les premières améliorations mesurables."],
      ["Fondation CRM", "Créer une source fiable", "Configurer les champs, étapes, responsables, notes et prochaines actions."],
      ["Pilote de campagne", "Assurer le suivi", "Lancer une petite campagne avec permission et mesurer la réponse."],
      ["Système de conversion", "Améliorer dans le temps", "Relier le processus, les rapports et le travail humain pour progresser durablement."],
    ],
    finalTitle: "Facilitez la continuité de chaque conversation.",
    finalBody:
      "Apportez les outils que vous utilisez déjà. ROALLA vous aide à décider quoi garder, relier et améliorer en premier.",
  },
} as const;

const ctaClass =
  "inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300";
const secondaryCtaClass =
  "inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:border-white";
const outlineCtaClass =
  "inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:border-slate-400";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = copy[locale === "fr" ? "fr" : "en"];
  return buildPageMetadata({ locale, path, title: c.metadataTitle, description: c.metadataDescription });
}

export default async function Page({ params, searchParams }: Props) {
  const { locale } = await params;
  const query = await searchParams;
  const c = copy[locale === "fr" ? "fr" : "en"];
  const entry = conversionEntry(query.entry ?? null);
  const fromGrowthPathway = entry === "growth-pathway";
  const homeLabel = locale === "fr" ? "Accueil" : "Home";
  const digitalLabel = locale === "fr" ? "Accompagnement numérique" : "Digital Enablement";
  return (
    <div className="page-shell">
      <JsonLd
        data={[
          webPageJsonLd(locale, path, c.title, c.metadataDescription),
          ...servicePageJsonLd({
            locale,
            path,
            name: c.title,
            description: c.metadataDescription,
            serviceType: "Customer Conversion Systems",
            offers: c.packages.map(([name, , description]) => ({ name, description })),
            faqs: [],
          }),
          breadcrumbJsonLd(locale, [
            { name: homeLabel, path: "" },
            { name: digitalLabel, path: "/services/digital" },
            { name: c.title },
          ]),
        ]}
      />

      <main>
        <section
          data-header-tone="dark"
          className="relative overflow-hidden bg-slate-950 px-6 pb-20 pt-32 text-white sm:px-10 lg:px-16 lg:pb-28 lg:pt-36"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(20,184,166,0.22),transparent_34%),radial-gradient(circle_at_10%_90%,rgba(245,183,77,0.14),transparent_30%)]" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-light">{c.eyebrow}</p>
            <div className="mt-5 max-w-4xl">
              <h1 className="service-dark-heading text-4xl font-serif font-bold leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl">
                {c.heroTitle}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{c.heroBody}</p>
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={{
                  pathname: "/conversion-review-estimate",
                  query: {
                    entry: entry ?? "conversion-page",
                    from_page: path,
                  },
                }}
                className={ctaClass}
              >
                {c.estimateCta}
              </Link>
              <ConversionReviewCta placement="hero" className={secondaryCtaClass} />
              {fromGrowthPathway ? (
                <Link
                  href={{ pathname: "/solutions/need/[groupId]", params: { groupId: "growth-visibility" } }}
                  className={secondaryCtaClass}
                >
                  {c.secondaryGrowthCta}
                </Link>
              ) : (
                <Link href="/services/digital" className={secondaryCtaClass}>
                  {c.secondaryCta}
                </Link>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:px-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-dark">{c.frameworkEyebrow}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-serif font-bold text-slate-950 sm:text-4xl">{c.frameworkTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{c.frameworkBody}</p>
          <ConversionFollowUpMotion locale={locale} />
        </section>

        <section className="bg-slate-50 px-6 py-12 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-dark">{c.dependenciesEyebrow}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {c.dependencies.map((dependency) => (
                <span key={dependency} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                  {dependency}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="conversion-review" className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:px-16">
          <div className="grid gap-8 rounded-3xl border border-primary/20 bg-primary/[0.05] p-7 lg:grid-cols-[1fr_0.95fr] lg:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-dark">{c.offerEyebrow}</p>
              <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">{c.offerTitle}</h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-700">{c.offerBody}</p>
              <p className="mt-5 text-sm font-bold text-primary-dark">{c.timeline}</p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                <span className="font-bold text-slate-900">{c.notIncludedLabel}: </span>
                {c.notIncludedBody}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={{
                    pathname: "/conversion-review-estimate",
                    query: {
                      entry: entry ?? "conversion-page",
                      from_page: path,
                    },
                  }}
                  className={ctaClass}
                >
                  {c.estimateCta}
                </Link>
                <ConversionReviewCta placement="review" className={outlineCtaClass} />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">{c.includedLabel}</p>
              <ul className="mt-4 space-y-4">
                {c.offerItems.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm">
                    <p className="text-sm font-bold text-slate-950">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.what}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-primary-dark">
                      {locale === "fr" ? "Pourquoi" : "Why"}: {item.why}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section data-header-tone="dark" className="bg-slate-950 px-6 py-16 text-white sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-light">{c.packagesEyebrow}</p>
            <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {c.packages.map(([name, title, description]) => (
                <article key={name} className="rounded-2xl border border-white/10 bg-white/[0.06] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-light">{name}</p>
                  <h3 className="service-dark-heading mt-3 text-xl font-serif font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 text-center sm:px-10 lg:px-16">
          <h2 className="text-3xl font-serif font-bold text-slate-950 sm:text-4xl">{c.finalTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">{c.finalBody}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={{
                pathname: "/conversion-review-estimate",
                query: {
                  entry: entry ?? "conversion-page",
                  from_page: path,
                },
              }}
              className={ctaClass}
            >
              {c.estimateCta}
            </Link>
            <ConversionReviewCta placement="closing" className={outlineCtaClass} />
          </div>
        </section>
      </main>

      <ConversionReviewCta placement="mobile" />
    </div>
  );
}
