import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { buildPageMetadata } from '@/lib/page-metadata'

const path = '/partners/commercialization'
const copy = {
  en: {
    title: 'Bring your technology into customer environments.',
    intro: 'ROALLA helps technology providers identify where their solution fits, validate a use case with buyers, and plan the integration or pilot that would demonstrate its value.',
    fit: 'This is for software, communications, cloud, and connected technology providers with a working solution and a specific market, customer problem, or integration to explore.',
    areas: [
      ['Validate the market and use case', 'Define the target buyer, the problem they will pay to solve, and what evidence would make the opportunity worth pursuing.'],
      ['Plan the integration and pilot', 'Identify the systems, security requirements, and delivery responsibilities. Agree on pilot measures and what would justify moving forward.'],
      ['Develop commercial relationships', 'Clarify what a channel or delivery partner would contribute. Where there is a mutual fit, explore introductions and the next commercial conversation.'],
    ],
    start: 'Start with a commercialization fit review',
    deliverable: 'Bring a product overview, your target customer, and the decision you’re trying to make. We’ll confirm fit and propose a scoped first engagement. A first engagement can produce a use-case brief, pilot criteria, and a plan for testing demand or integration.',
    cta: 'Discuss a commercialization project',
  },
  fr: {
    title: 'Déployez votre technologie chez vos clients.',
    intro: 'ROALLA aide les fournisseurs de technologies à cibler les bons marchés, à valider un cas d’usage auprès d’acheteurs et à préparer une intégration ou un projet pilote pour démontrer la valeur de leur solution.',
    fit: 'Cet accompagnement s’adresse aux fournisseurs de logiciels, de services de communication, de services infonuagiques ou de technologies connectées qui disposent d’une solution fonctionnelle et souhaitent explorer un marché, un besoin client ou une intégration.',
    areas: [
      ['Valider le marché et le cas d’usage', 'Précisez l’acheteur visé, le problème qu’il souhaite résoudre et les éléments qui justifieraient de poursuivre.'],
      ['Préparer l’intégration et le projet pilote', 'Définissez les systèmes, les exigences de sécurité et les responsabilités. Fixez les critères de réussite et les conditions pour aller plus loin.'],
      ['Développer des relations commerciales', 'Précisez le rôle d’un partenaire de distribution ou de réalisation. Lorsque les intérêts concordent, envisagez des mises en relation et une première discussion commerciale.'],
    ],
    start: 'Commencez par un échange sur votre projet',
    deliverable: 'Présentez votre produit, la clientèle visée et la décision à prendre. Nous confirmerons si nous pouvons vous aider et proposerons un premier mandat ciblé. Celui-ci peut comprendre une fiche de cas d’usage, des critères pour un projet pilote et un plan pour valider la demande ou l’intégration.',
    cta: 'Discuter d’un projet de commercialisation',
  },
} as const

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const c = copy[locale === 'fr' ? 'fr' : 'en']
  return buildPageMetadata({ locale, path, title: c.title, description: c.intro })
}

export default async function CommercializationPage({ params }: Props) {
  const { locale } = await params
  const fr = locale === 'fr'
  const c = copy[fr ? 'fr' : 'en']
  return (
    <>
      <section data-header-tone="dark" className="bg-slate-950 px-5 pb-12 pt-28 text-white sm:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-wide text-primary-light">{fr ? 'Pour les fournisseurs de technologies' : 'For technology providers'}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold text-white sm:text-6xl">{c.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{c.intro}</p>
          <a href="#start" className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-primary px-5 py-3 font-bold text-slate-950">{c.cta}</a>
        </div>
      </section>
      <div className="mx-auto max-w-6xl space-y-8 px-5 py-12 sm:px-8">
        <p className="max-w-3xl text-lg leading-8 text-slate-700">{c.fit}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {c.areas.map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-serif text-xl font-bold text-slate-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-700">{body}</p>
            </article>
          ))}
        </div>
        <section id="start" className="scroll-mt-28 rounded-2xl border border-primary/25 bg-cyan-50 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-slate-950">{c.start}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">{c.deliverable}</p>
          <Link href={{ pathname: '/contact', query: { intent: 'consulting', focus: 'technology', offer: 'technology-commercialization', from_page: path, goal: c.cta, quick: 'outcome' } }} className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-primary-dark px-5 py-3 font-bold text-white">
            {c.cta}
          </Link>
        </section>
      </div>
    </>
  )
}
