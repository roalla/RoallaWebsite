import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  DatabaseZap,
  GitBranch,
  Library,
  LockKeyhole,
  Network,
  ShieldCheck,
  UserCheck,
  Workflow,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import ServiceActionTiles from "@/components/services/ServiceActionTiles";
import ServiceTrends2027 from "@/components/services/ServiceTrends2027";
import type { AgenticServiceCopy } from "@/lib/agentic-service-content";
import { attributedServiceTileHref } from "@/lib/service-action-tiles";
import RouteCinematicHero from "@/components/hero/RouteCinematicHero";
import ServiceVisualTiles, { ServiceDetails } from "@/components/services/ServiceVisualTiles";

const capabilityIcons = [Bot, Workflow, Network, UserCheck] as const;
const layerIcons = [GitBranch, BrainCircuit, Library] as const;

export default function AgenticLanding({
  locale,
  content,
}: {
  locale: string;
  content: AgenticServiceCopy;
}) {
  const lang = locale === "fr" ? "fr" : "en";
  const readinessHref = attributedServiceTileHref(
    "/ai-agent-readiness-review",
    "ai-agents",
    "hero-readiness",
  );
  const readinessLabel =
    lang === "fr"
      ? "Lancer la revue de préparation aux agents IA"
      : "Start the AI Agent Readiness Review";

  return (
    <div className="container mx-auto px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pt-28">
      <header
        className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-950 px-5 py-8 text-white shadow-xl sm:px-7 sm:py-12 lg:px-12 lg:py-16"
        data-header-tone="dark"
      >
        <RouteCinematicHero variant="ai-agents" priority className="absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/94 to-slate-950/25"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-slate-950/75" aria-hidden />
        <div className="relative lg:max-w-[58%]">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">{content.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-serif font-bold leading-tight text-white md:text-6xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">{content.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">
              {lang === "fr" ? "ROALLA offre du conseil en IA agentique et développe des agents IA pour les entreprises canadiennes. Confiez-leur des tâches précises dans des outils autorisés et laissez les approbations importantes à votre équipe." : "ROALLA provides agentic AI consulting and AI agent development for Canadian businesses. Give an agent a defined task across approved tools and keep important approvals with your team."}
            </p>
            <Link href={readinessHref} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-gold px-4 py-3 font-semibold text-slate-950 hover:bg-brand-gold-light">
              {readinessLabel}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-4 pt-8 sm:pt-12">
        <section className="rounded-2xl border border-primary/20 bg-primary/[.04] p-5 sm:p-6">
          <h2 className="font-serif text-xl font-bold text-slate-950">ROALLA AI Business Team</h2>
          <p className="mt-2 text-slate-700">{lang === "fr" ? "Vous débutez avec l’IA ? Découvrez quatre assistants configurés pour les tâches quotidiennes de votre petite entreprise." : "New to AI? Explore four assistants configured to help with your small business’s everyday work."}</p>
          <Link href="/services/ai-business-team" className="mt-3 inline-flex items-center gap-2 font-semibold text-primary-dark hover:underline">
            {lang === "fr" ? "Découvrir l’équipe IA" : "Explore the AI Business Team"}<ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>
        <ServiceDetails title={lang === "fr" ? "Exemple de flux avec approbation humaine" : "Example workflow with human approval"}>
          <p className="max-w-3xl text-sm leading-6 text-slate-700">
            {lang === "fr"
              ? "Un agent peut lire une demande, vérifier les règles de service approuvées et préparer une mise à jour du dossier. L’équipe approuve l’envoi d’un message au client ou tout autre changement important. On mesure le délai de traitement, les exceptions et les corrections."
              : "An agent can read a request, check approved service rules and draft a record update. The team approves customer messages and other consequential changes. Track handling time, exceptions and corrections."}
          </p>
          <p className="mt-3 text-sm text-slate-700">
            {lang === "fr" ? "Pour la réponse aux appels et la collecte initiale, voyez plutôt " : "For call answering and frontline intake, explore the "}
            <Link href="/ai-employee" className="font-semibold text-primary-dark underline underline-offset-4">
              {lang === "fr" ? "l’Employé IA" : "AI Employee for customer intake"}
            </Link>.
          </p>
        </ServiceDetails>
        <section aria-labelledby="agent-outcomes">
          <h2 id="agent-outcomes" className="mb-4 font-serif text-2xl font-bold sm:text-3xl">
            {lang === "fr" ? "Le travail qu’un agent peut soutenir" : "Where an AI agent can help"}
          </h2>
          <ServiceVisualTiles tiles={[
            { title: lang === "fr" ? "Traitez les demandes plus vite" : "Respond to requests sooner", summary: lang === "fr" ? "Recueillez le contexte et facilitez les relais humains." : "Gather context and hand off to the right person.", image: "/images/executive-insights/contact-centre-ai.webp" },
            { title: lang === "fr" ? "Faites avancer les dossiers" : "Keep cases moving", summary: lang === "fr" ? "Préparez les dossiers et résumez les changements." : "Prepare records and summarize what changed.", image: "/images/services/digital-outcome-operations.opt.webp" },
            { title: lang === "fr" ? "Aidez les équipes à préparer leur travail" : "Help teams prepare their work", summary: lang === "fr" ? "Rassemblez des sources fiables et préparez des ébauches." : "Gather trusted sources and prepare drafts for review.", image: "/images/services/ai-agents-hero.opt.webp" },
          ].map((tile, index) => ({
            ...tile,
            children: <dl className="space-y-3">{content.useCases.slice(index * 2, index * 2 + 2).map(({ title, description }) => (
              <div key={title}><dt className="font-semibold text-slate-950">{title}</dt><dd>{description}</dd></div>
            ))}</dl>,
          }))} />
        </section>
        <ServiceDetails title={lang === "fr" ? "Revue de préparation et options de départ" : "Readiness review and starting options"}>
        <ServiceActionTiles serviceId="ai-agents" locale={lang} className="pt-10" />
        <section
          aria-labelledby="agentic-evidence-title"
          data-testid="agentic-evidence-band"
          className="mt-8 grid gap-6 rounded-2xl border border-primary/20 bg-primary/[.04] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-primary-dark">
              {locale === "fr" ? "Les preuves d’abord" : "Evidence first"}
            </p>
            <h2 id="agentic-evidence-title" className="mt-2 text-2xl font-serif font-bold text-slate-950 sm:text-3xl">
              {locale === "fr"
                ? "Trouvez le flux prêt pour un agent IA, et les contrôles dont il a besoin"
                : "Find the workflow that is ready for an AI agent—and the controls it needs"}
            </h2>
            <p className="mt-3 text-slate-700">
              {locale === "fr"
                ? "Une courte revue distingue un cas d’usage utile et gouvernable d’une démo impressionnante avant de connecter l’IA à vos systèmes."
                : "A short review separates a valuable, governable use case from an impressive demo before AI is connected to your systems."}
            </p>
          </div>
          <Link
            href={attributedServiceTileHref("/ai-agent-readiness-review", "ai-agents", "evidence-band")}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-gold px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {readinessLabel}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Link>
        </section>
        <section className="mt-5 rounded-3xl border border-brand-gold/50 bg-brand-gold/10 p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-slate-700">{content.starterEyebrow}</p>
          <div className="mt-3 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-950">{content.starterTitle}</h2>
              <p className="mt-4 leading-7 text-slate-700">{content.starterDescription}</p>
              <p className="mt-4 text-sm font-semibold text-slate-800">{content.starterFit}</p>
            </div>
            <div>
              <ul className="space-y-3">{content.starterIncludes.map((item) => <li key={item} className="flex gap-2 rounded-xl bg-white/80 p-3 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{item}</li>)}</ul>
              <Link href={{ pathname: "/contact", query: { goal: content.starterTitle } }} className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark">{content.starterCta}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </section>
        </ServiceDetails>
        <ServiceDetails title={lang === "fr" ? "Approbations humaines, garde-fous et déploiement" : "Human approvals, safeguards and rollout"}>
        <section className="grid gap-8 rounded-3xl border border-primary/20 bg-primary/[.04] p-7 sm:p-9 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm"><ShieldCheck className="h-6 w-6 text-primary-dark" aria-hidden /></span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[.18em] text-primary-dark">{content.governanceEyebrow}</p>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">{content.governanceTitle}</h2>
            <p className="mt-4 leading-7 text-slate-700">{content.governanceDescription}</p>
            <Link href="/ai-policy" className="mt-5 inline-flex items-center text-sm font-bold text-primary-dark hover:underline">{locale === "fr" ? "Lire notre politique d’IA" : "Read our AI policy"}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {content.governance.map((item) => <li key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm"><LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{item}</li>)}
          </ul>
        </section>
        <section className="py-16">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-primary-dark">{content.methodEyebrow}</p>
          <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950 md:text-4xl">{content.methodTitle}</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {content.method.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span>
                <h3 className="mt-4 font-serif text-lg font-bold text-slate-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>
        </ServiceDetails>
        <ServiceDetails title={lang === "fr" ? "Capacités, plateforme et services connexes" : "Capabilities, platform and related services"}>
        <section className="py-16">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-primary-dark">{content.capabilitiesEyebrow}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-serif font-bold text-slate-950 md:text-4xl">{content.capabilitiesTitle}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">{content.capabilitiesDescription}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {content.capabilities.map((capability, index) => {
              const Icon = capabilityIcons[index];
              return (
                <article key={capability.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10"><Icon className="h-5 w-5 text-primary-dark" aria-hidden /></span>
                  <h3 className="mt-4 text-xl font-serif font-bold text-slate-950">{capability.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{capability.description}</p>
                  <ul className="mt-4 space-y-2">
                    {capability.points.map((point) => <li key={point} className="flex gap-2 text-sm text-slate-600"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{point}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
        <section className="py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-primary-dark">{content.platformEyebrow}</p>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950 md:text-4xl">{content.platformTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-700">{content.platformDescription}</p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {content.platformLayers.map((layer, index) => {
              const Icon = layerIcons[index];
              return <article key={layer.title} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><DatabaseZap className="absolute right-5 top-5 h-4 w-4 text-slate-300" aria-hidden /><Icon className="h-6 w-6 text-primary-dark" aria-hidden /><h3 className="mt-4 text-xl font-serif font-bold text-slate-950">{layer.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{layer.description}</p></article>;
            })}
          </div>
        </section>
        <nav aria-label={content.journeyLabel} className="relative z-10 mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:p-5">
          <ol className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {content.journey.map((stage, index) => {
              const current = stage.href === "/services/ai-agents";
              return (
                <li key={`${stage.label}-${index}`} className="relative">
                  <Link href={stage.href as "/services/ai-agents"} aria-current={current ? "page" : undefined} className={`block h-full rounded-xl border p-3 transition-colors ${current ? "border-primary bg-primary/10" : "border-transparent hover:border-primary/30 hover:bg-slate-50"}`}>
                    <span className="text-[10px] font-bold tracking-widest text-primary-dark">{String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-1 block font-serif font-bold text-slate-950">{stage.label}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-600">{stage.description}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
          <Link href="/services/automation" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary-dark underline">{content.secondaryCta}</Link>
          <Link href={{ pathname: "/contact", query: { goal: "ROALLA Agentic" } }} className="mt-4 block font-semibold text-primary-dark underline">{content.cta}</Link>
        </ServiceDetails>
        <ServiceDetails title={lang === "fr" ? "Questions et lectures complémentaires" : "Questions and further reading"}>
        <ServiceTrends2027 serviceId="ai-agents" locale={lang} />

        <section className="py-16">
          <h2 className="text-3xl font-serif font-bold text-slate-950">{content.faqTitle}</h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {content.faqs.map(({ question, answer }) => <details key={question} className="py-4"><summary className="cursor-pointer font-semibold text-slate-950">{question}</summary><p className="mt-3 max-w-4xl text-sm leading-6 text-slate-700">{answer}</p></details>)}
          </div>
        </section>
        </ServiceDetails>
        <section className="rounded-3xl bg-slate-950 p-5 text-white sm:p-10" data-header-tone="dark">
          <h2 className="max-w-3xl text-3xl font-serif font-bold text-white">{content.finalTitle}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-300">{content.finalDescription}</p>
          <Link href={readinessHref} className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-brand-gold px-6 py-3 font-semibold text-slate-950 hover:bg-brand-gold-light">{readinessLabel}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
        </section>
      </div>
    </div>
  );
}
