import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2, KeyRound } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { Link } from '@/i18n/navigation'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from '@/lib/structured-data'

const path = '/services/post-quantum-readiness'
type Props = { params: Promise<{ locale: string }> }

const copy = {
  en: {
    home: 'Home',
    security: 'Security, Risk & Compliance',
    name: 'Post-Quantum Readiness',
    title: 'Prepare to protect sensitive data in the post-quantum era.',
    intro: 'ROALLA helps Canadian organizations identify which critical systems rely on public-key cryptography, find out what suppliers can upgrade, and decide where to start.',
    description: 'Identify cryptographic dependencies, evaluate supplier readiness, and plan a phased transition to post-quantum cryptography.',
    cta: 'Request a Post-Quantum Readiness Review',
    goal: 'Assess our post-quantum readiness and identify migration priorities.',
    whyTitle: 'Why start now?',
    whyBody: 'An attacker could collect encrypted communications today and decrypt them later if a sufficiently powerful quantum computer becomes available. This is known as “harvest now, decrypt later.” Start with information that must remain confidential for years and systems that take a long time to upgrade.',
    guidance: 'Read the Canadian Centre for Cyber Security guidance',
    guidanceUrl: 'https://www.cyber.gc.ca/en/guidance/preparing-your-organization-quantum-threat-cryptography-itsap00017',
    reviewTitle: 'What the review delivers',
    deliverables: [
      ['A scoped inventory', 'Map public-key cryptography dependencies across critical systems, certificates, and supplier-managed services. Record where evidence is missing.'],
      ['Prioritized findings', 'Rank the systems in scope by data sensitivity, how long it must stay confidential, the importance of the service, and the time needed to upgrade.'],
      ['Supplier questions for your next renewal', 'Ask what standardized post-quantum capabilities are supported, when they will be available, and whether your current products can be upgraded.'],
      ['A phased migration roadmap', 'Set owners, decision points, and testing milestones. Identify where systems need to support future changes to cryptography without disrupting operations.'],
    ],
    fitTitle: 'When to request a review',
    fit: ['You handle sensitive records that must stay confidential for years.', 'Critical applications or equipment take a long time to upgrade or replace.', 'A major renewal or procurement decision gives you a chance to confirm supplier support.'],
    scope: 'ROALLA supports assessment, requirements, supplier evaluation, and migration planning. Qualified specialists handle technical implementation and validation.',
    related: 'Explore Canadian Digital Sovereignty',
  },
  fr: {
    home: 'Accueil',
    security: 'Sécurité, risque et conformité',
    name: 'Préparation postquantique',
    title: 'Préparez-vous à protéger vos données sensibles à l’ère postquantique.',
    intro: 'ROALLA aide les organisations canadiennes à repérer les systèmes critiques qui utilisent la cryptographie à clé publique, à vérifier ce que leurs fournisseurs peuvent mettre à niveau et à choisir par où commencer.',
    description: 'Repérez les dépendances cryptographiques, évaluez la préparation des fournisseurs et planifiez une transition graduelle vers la cryptographie postquantique.',
    cta: 'Demander une revue de préparation postquantique',
    goal: 'Évaluer notre préparation postquantique et établir nos priorités de migration.',
    whyTitle: 'Pourquoi commencer dès maintenant?',
    whyBody: 'Un attaquant pourrait recueillir aujourd’hui des communications chiffrées et les déchiffrer plus tard si un ordinateur quantique suffisamment puissant devient disponible. On parle de « recueillir maintenant, déchiffrer plus tard ». Commencez par les renseignements qui doivent demeurer confidentiels pendant des années et les systèmes dont la mise à niveau demande du temps.',
    guidance: 'Consulter les conseils du Centre canadien pour la cybersécurité',
    guidanceUrl: 'https://www.cyber.gc.ca/fr/orientation/preparez-votre-organisation-menace-pose-informatique-quantique-itsap-00017',
    reviewTitle: 'Ce que la revue vous apporte',
    deliverables: [
      ['Un inventaire ciblé', 'Cartographier les dépendances à la cryptographie à clé publique dans les systèmes critiques, les certificats et les services gérés par des fournisseurs. Noter les preuves manquantes.'],
      ['Des constats par ordre de priorité', 'Classer les systèmes selon la sensibilité des données, la durée de confidentialité requise, l’importance du service et le délai de mise à niveau.'],
      ['Des questions à poser aux fournisseurs avant le renouvellement', 'Vérifier quelles capacités postquantiques normalisées sont prises en charge, quand elles seront disponibles et si les produits déjà en service peuvent être mis à niveau.'],
      ['Un plan de migration par étapes', 'Désigner les responsables et fixer les étapes de décision et d’essai. Déterminer quels systèmes doivent permettre de modifier la cryptographie sans perturber les activités.'],
    ],
    fitTitle: 'Quand demander une revue',
    fit: ['Vous traitez des dossiers sensibles qui doivent rester confidentiels pendant des années.', 'Des applications ou des équipements critiques prennent du temps à mettre à niveau ou à remplacer.', 'Un achat ou un renouvellement important vous donne l’occasion de confirmer le soutien de vos fournisseurs.'],
    scope: 'ROALLA vous accompagne dans l’évaluation, la définition des exigences, la comparaison des fournisseurs et la planification de la migration. La mise en œuvre technique et la validation sont confiées à des spécialistes qualifiés.',
    related: 'Explorer la souveraineté numérique canadienne',
  },
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const c = copy[locale === 'fr' ? 'fr' : 'en']
  return buildPageMetadata({ locale, path, title: `${c.name} | ROALLA`, description: c.description })
}

export default async function PostQuantumReadinessPage({ params }: Props) {
  const { locale } = await params
  const language = locale === 'fr' ? 'fr' : 'en'
  const c = copy[language]
  const inquiry = {
    pathname: '/contact' as const,
    query: { intent: 'security', offer: "post-quantum-readiness", from_page: path, goal: c.goal },
  }

  return (
    <div className="page-shell bg-slate-50">
      <JsonLd data={[
        webPageJsonLd(language, path, c.name, c.description),
        ...servicePageJsonLd({
          locale: language, path, name: c.name, description: c.description,
          serviceType: c.name, offers: [], faqs: [],
        }),
        breadcrumbJsonLd(language, [
          { name: c.home, path: '' },
          { name: c.security, path: '/services/security-risk-compliance' },
          { name: c.name },
        ]),
      ]} />

      <section data-header-tone="dark" className="relative overflow-hidden bg-slate-950 px-4 pb-20 pt-28 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(6,182,212,0.20),transparent_36%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{c.name}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">{c.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{c.intro}</p>
          <Link href={inquiry} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200">
            {c.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <section aria-labelledby="pq-why" className="grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <KeyRound className="h-8 w-8 text-primary-dark" aria-hidden />
            <h2 id="pq-why" className="mt-4 font-serif text-3xl font-bold text-slate-950">{c.whyTitle}</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-700">{c.whyBody}</p>
            <a href={c.guidanceUrl} className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4">{c.guidance}</a>
          </div>
        </section>

        <section aria-labelledby="pq-review">
          <h2 id="pq-review" className="font-serif text-3xl font-bold text-slate-950">{c.reviewTitle}</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {c.deliverables.map(([title, body]) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <h3 className="text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 leading-7 text-slate-700">{c.scope}</p>
        </section>

        <section aria-labelledby="pq-fit" className="rounded-2xl border border-primary/20 bg-white p-6 sm:p-8">
          <h2 id="pq-fit" className="font-serif text-3xl font-bold text-slate-950">{c.fitTitle}</h2>
          <ul className="mt-5 space-y-3">
            {c.fit.map((item) => (
              <li key={item} className="flex gap-3 leading-7 text-slate-700">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary-dark" aria-hidden />{item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={inquiry} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 text-sm font-bold text-white hover:bg-primary-darker">
              {c.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
            <Link href="/services/canadian-digital-sovereignty" className="inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4">
              {c.related}
            </Link>
            <Link href="/services/critical-technology-supplier-review" className="inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4">
              {language === 'fr' ? 'Évaluer un fournisseur avant le renouvellement' : 'Review a supplier before renewal'}
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
