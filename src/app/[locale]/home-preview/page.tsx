import type { Metadata } from "next";
import { ArrowRight, BarChart3, Check, ChevronRight, Cog, Laptop, MessageCircle, Network, Target } from "lucide-react";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string }> };
const path = "/home-preview";

const content = {
  en: {
    eyebrow: "ROALLA Business Enablement Group",
    title: "Get found, respond faster, and operate with less friction.",
    subtitle: "Practical websites, communications, automation, and technology guidance for growing businesses.",
    primary: "Find my best starting point",
    secondary: "See how we help",
    trust: ["Needs-led advice", "Practical implementation", "Canadian business support"],
    lanes: [
      { icon: BarChart3, title: "Get more customers", body: "Make your business easier to find, understand, and choose.", href: "/solutions/need/growth-visibility" },
      { icon: Cog, title: "Improve operations", body: "Reduce missed handoffs, duplicate work, and response delays.", href: "/solutions/need/automation-ai" },
      { icon: Laptop, title: "Choose technology", body: "Compare options and move forward with clear requirements.", href: "/services/technology-advisory" },
    ],
    reviewEyebrow: "Focused starting points",
    reviewTitle: "Start with a focused review",
    reviewBody: "You do not need to know the right technology before you speak with ROALLA. Start with the pressure you are feeling and we will help define the next practical move.",
    offers: [
      [Target, "Customer Conversion Review", "Find where inquiries, contacts, and follow-up are being lost.", "/services/customer-conversion-systems"],
      [Laptop, "Website & Visibility Review", "Improve how customers find, understand, and trust your business.", "/services/search-ai-visibility"],
      [MessageCircle, "Communications Review", "Reduce missed calls and improve customer and employee response.", "/services/unified-communications-contact-centres-ai-employees"],
      [Network, "Automation Opportunity Review", "Identify the smallest automation that can create durable value.", "/automation-opportunity-review"],
      [Check, "Technology Decision Review", "Compare providers and platforms against your real requirements.", "/technology-decision-review"],
    ] as const,
    proofEyebrow: "How ROALLA works",
    proofTitle: "A clear path from business pressure to working capability.",
    steps: ["Clarify the outcome", "Choose the right path", "Implement and improve"],
    finalTitle: "Ready to decide what should happen next?",
    finalBody: "Tell us what is creating pressure, and we will reply with a practical starting point.",
    finalCta: "Start here",
  },
  fr: {
    eyebrow: "ROALLA Business Enablement Group",
    title: "Soyez trouvé, répondez plus vite et réduisez les frictions.",
    subtitle: "Sites web, communications, automatisation et conseils technologiques pratiques pour les entreprises en croissance.",
    primary: "Trouver mon meilleur point de départ",
    secondary: "Voir notre approche",
    trust: ["Conseils axés sur vos besoins", "Mise en œuvre pratique", "Soutien aux entreprises canadiennes"],
    lanes: [
      { icon: BarChart3, title: "Gagner plus de clients", body: "Rendez votre entreprise plus facile à trouver, comprendre et choisir.", href: "/solutions/need/growth-visibility" },
      { icon: Cog, title: "Améliorer les opérations", body: "Réduisez les transferts manqués, le travail en double et les délais.", href: "/solutions/need/automation-ai" },
      { icon: Laptop, title: "Choisir la technologie", body: "Comparez les options et avancez avec des exigences claires.", href: "/services/technology-advisory" },
    ],
    reviewEyebrow: "Points de départ ciblés",
    reviewTitle: "Commencez par une revue ciblée",
    reviewBody: "Vous n’avez pas besoin de connaître la bonne technologie avant de parler à ROALLA. Commencez par votre pression actuelle et nous définirons la prochaine étape pratique.",
    offers: [
      [Target, "Revue de conversion client", "Repérez où les demandes, contacts et suivis se perdent.", "/services/customer-conversion-systems"],
      [Laptop, "Revue du site et de la visibilité", "Améliorez la façon dont les clients vous trouvent et vous comprennent.", "/services/search-ai-visibility"],
      [MessageCircle, "Revue des communications", "Réduisez les appels manqués et améliorez les réponses.", "/services/unified-communications-contact-centres-ai-employees"],
      [Network, "Revue des occasions d’automatisation", "Trouvez la plus petite automatisation à valeur durable.", "/automation-opportunity-review"],
      [Check, "Revue de décision technologique", "Comparez les fournisseurs et plateformes selon vos exigences.", "/technology-decision-review"],
    ] as const,
    proofEyebrow: "Notre façon de travailler",
    proofTitle: "Un parcours clair, de la pression d’affaires à la capacité opérationnelle.",
    steps: ["Clarifier le résultat", "Choisir la bonne voie", "Mettre en œuvre et améliorer"],
    finalTitle: "Prêt à décider de la prochaine étape?",
    finalBody: "Décrivez ce qui crée de la pression et nous vous répondrons avec un point de départ pratique.",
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
    title: `${c.title} | ROALLA Preview`,
    description: c.subtitle,
    ogTitle: `${c.title} | ROALLA`,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function HomePreview({ params }: Props) {
  const { locale } = await params;
  const c = content[locale === "fr" ? "fr" : "en"];
  return (
    <div className="page-shell">
      <JsonLd data={[webPageJsonLd(locale, path, `${c.title} | ROALLA Preview`, c.subtitle), breadcrumbJsonLd(locale, [{ name: locale === "fr" ? "Accueil" : "Home", path: "" }, { name: "ROALLA Preview" }])]} />
      <section data-header-tone="dark" className="relative overflow-hidden bg-slate-950 px-6 pb-14 pt-20 text-white sm:px-10 lg:px-16 lg:pb-20 lg:pt-28">
        <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden>
          <div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-56 w-2/3 -skew-x-12 bg-primary/10 blur-2xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{c.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-serif font-bold leading-tight sm:text-5xl lg:text-6xl">{c.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{c.subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/assessment" className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">{c.primary}<ArrowRight className="ml-2 h-4 w-4" /></Link>
              <a href="#starting-points" className="inline-flex items-center rounded-full border border-white/35 px-6 py-3 text-sm font-bold text-white transition hover:border-white">{c.secondary}<ChevronRight className="ml-2 h-4 w-4" /></a>
            </div>
          </div>
          <div className="relative mx-auto flex h-72 w-full max-w-md items-center justify-center lg:h-96">
            <div className="absolute h-64 w-64 rotate-45 rounded-[28%] border border-cyan-300/40 bg-primary/10 shadow-[0_0_90px_rgba(0,180,197,0.32)] lg:h-80 lg:w-80" />
            <div className="absolute h-40 w-40 -rotate-12 rounded-[28%] border border-brand-gold/50 bg-brand-gold/10 lg:h-52 lg:w-52" />
            <div className="relative text-center"><p className="text-6xl font-black tracking-tight text-primary">R</p><p className="mt-2 text-xs font-bold uppercase tracking-[0.28em] text-slate-300">Assess · Build · Improve</p></div>
          </div>
        </div>
        <div className="relative mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-center text-sm font-semibold text-slate-300">{c.trust.map((item) => <span key={item} className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />{item}</span>)}</div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-6 py-8 sm:px-10 lg:grid-cols-3 lg:px-16">
        {c.lanes.map(({ icon: Icon, title, body, href }) => <a key={title} href={`/${locale}${href}`} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"><div className="flex items-start justify-between gap-4"><span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-dark"><Icon className="h-6 w-6" /></span><ArrowRight className="h-5 w-5 text-primary transition group-hover:translate-x-1" /></div><h2 className="mt-5 text-2xl font-serif font-bold text-slate-950">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></a>)}
      </section>

      <section id="starting-points" className="bg-slate-50 px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-dark">{c.reviewEyebrow}</p><h2 className="mt-3 max-w-3xl text-3xl font-serif font-bold text-slate-950 sm:text-4xl">{c.reviewTitle}</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{c.reviewBody}</p><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{c.offers.map(([Icon, title, body, href]) => <a key={title} href={`/${locale}${href}`} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary hover:shadow-md"><Icon className="h-6 w-6 text-primary" /><h3 className="mt-5 min-h-12 text-lg font-serif font-bold leading-snug text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{body}</p><span className="mt-5 inline-flex items-center text-sm font-bold text-primary-dark">{locale === "fr" ? "Voir la revue" : "Explore the review"}<ArrowRight className="ml-1.5 h-4 w-4 transition group-hover:translate-x-1" /></span></a>)}</div></div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16"><div className="rounded-3xl bg-slate-950 p-8 text-white lg:p-12"><p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">{c.proofEyebrow}</p><h2 className="mt-3 max-w-3xl text-3xl font-serif font-bold sm:text-4xl">{c.proofTitle}</h2><div className="mt-9 grid gap-4 md:grid-cols-3">{c.steps.map((step, index) => <div key={step} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"><span className="text-sm font-bold text-brand-gold">0{index + 1}</span><p className="mt-3 text-lg font-semibold">{step}</p><div className="mt-5 h-1 rounded-full bg-primary/70" /></div>)}</div></div></section>

      <section className="px-6 pb-20 pt-4 text-center sm:px-10 lg:px-16"><h2 className="text-3xl font-serif font-bold text-slate-950 sm:text-4xl">{c.finalTitle}</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">{c.finalBody}</p><Link href="/contact" className="mt-7 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">{c.finalCta}<ArrowRight className="ml-2 h-4 w-4" /></Link></section>
    </div>
  );
}
