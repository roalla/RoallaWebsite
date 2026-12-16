import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { Link } from '@/i18n/navigation'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from '@/lib/structured-data'

const path = '/services/critical-technology-supplier-review'
type Props = { params: Promise<{ locale: string }> }

const copy = {
  en: {
    home: 'Home',
    parent: 'Security, Risk & Compliance',
    name: 'Critical Technology Supplier Review',
    title: 'Know what to ask before you sign or renew.',
    intro: 'Bring one critical cloud, software, or managed IT provider, or one upcoming renewal. ROALLA helps you verify what the provider can deliver and decide whether to renew, renegotiate, or replace it.',
    description: 'Review one critical technology supplier’s data access, recovery evidence, exit options, and post-quantum upgrade plans before you sign or renew.',
    cta: 'Review a supplier before renewal',
    goal: 'Review one critical technology supplier before we sign or renew.',
    reviewTitle: 'What we review',
    checks: [
      ['Data access and subcontractors', 'Confirm where data is stored, processed, backed up, and accessed. Identify which subcontractors support the service and who can administer it.'],
      ['Recovery and continuity', 'Ask for recovery test results, check what they cover, and clarify who restores service and communicates during an outage.'],
      ['Export and exit options', 'Check what can be exported, in which formats, and at what cost. Review notice periods, migration assistance, and how you can verify return or deletion of data.'],
      ['Post-quantum upgrade plans', 'Where relevant, ask what standards the provider plans to support, when upgrades are expected, and whether your current service or equipment can be upgraded.'],
    ],
    briefTitle: 'A decision brief you can take into the renewal',
    brief: 'See which claims are backed by evidence, what remains unverified, which commitments to request, and what each option would mean for your operations. The brief identifies who should follow up and which questions to raise with legal or technical specialists.',
    guidance: 'Read the Cyber Centre’s cloud contract guidance',
    guidanceUrl: 'https://www.cyber.gc.ca/en/guidance/recommended-cyber-security-contract-clauses-cloud-services-itsm50104',
    relatedTitle: 'Related advisory services',
    sovereignty: 'Canadian Digital Sovereignty',
    postQuantum: 'Post-Quantum Readiness',
    billC8: 'Bill C-8 Readiness Review',
  },
  fr: {
    home: 'Accueil',
    parent: 'Sécurité, risque et conformité',
    name: 'Revue des fournisseurs technologiques critiques',
    title: 'Sachez quoi demander avant de signer ou de renouveler.',
    intro: 'Choisissez un fournisseur essentiel de services infonuagiques, de logiciels ou de services TI gérés, ou un renouvellement à venir. ROALLA vous aide à vérifier ce que le fournisseur peut livrer et à décider s’il faut renouveler l’entente, la renégocier ou changer de fournisseur.',
    description: 'Avant de signer ou de renouveler, évaluez les accès aux données, les preuves de reprise, les options de sortie et les plans de mise à niveau postquantique d’un fournisseur essentiel.',
    cta: 'Évaluer un fournisseur avant le renouvellement',
    goal: 'Évaluer un fournisseur technologique essentiel avant de signer ou de renouveler une entente.',
    reviewTitle: 'Ce que nous examinons',
    checks: [
      ['Accès aux données et sous-traitants', 'Confirmer où les données sont stockées, traitées, sauvegardées et consultées. Repérer les sous-traitants qui participent au service et les personnes qui peuvent l’administrer.'],
      ['Reprise et continuité', 'Demander les résultats des essais de reprise, vérifier leur portée et préciser qui rétablit le service et qui communique en cas de panne.'],
      ['Options d’exportation et de sortie', 'Vérifier quelles données peuvent être exportées, dans quels formats et à quel coût. Examiner les délais de préavis, l’aide à la migration et les moyens de confirmer la restitution ou la suppression des données.'],
      ['Plans de mise à niveau postquantique', 'Au besoin, demander quelles normes le fournisseur prévoit de prendre en charge, quand les mises à niveau sont attendues et si le service ou l’équipement actuel peut être mis à niveau.'],
    ],
    briefTitle: 'Une fiche de décision pour préparer le renouvellement',
    brief: 'Distinguez les affirmations étayées des points à vérifier, précisez les engagements à demander et mesurez les effets de chaque option sur vos activités. La fiche désigne les responsables du suivi et les questions à soumettre aux spécialistes juridiques ou techniques.',
    guidance: 'Consulter les recommandations du Centre pour la cybersécurité sur les contrats de services infonuagiques',
    guidanceUrl: 'https://www.cyber.gc.ca/fr/orientation/clauses-contractuelles-recommandees-matiere-cybersecurite-pour-services-infonuagiques-itsm50104',
    relatedTitle: 'Services-conseils connexes',
    sovereignty: 'Souveraineté numérique canadienne',
    postQuantum: 'Préparation postquantique',
    billC8: 'Revue de préparation Bill C-8',
  },
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const c = copy[locale === 'fr' ? 'fr' : 'en']
  return buildPageMetadata({ locale, path, title: `${c.name} | ROALLA`, description: c.description })
}

export default async function CriticalTechnologySupplierReviewPage({ params }: Props) {
  const { locale } = await params
  const language = locale === 'fr' ? 'fr' : 'en'
  const c = copy[language]
  const inquiry = {
    pathname: '/contact' as const,
    query: { intent: 'security', offer: "critical-technology-supplier-review", from_page: path, goal: c.goal },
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
          { name: c.parent, path: '/services/security-risk-compliance' },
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

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <section aria-labelledby="supplier-review-scope">
          <h2 id="supplier-review-scope" className="font-serif text-3xl font-bold text-slate-950">{c.reviewTitle}</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {c.checks.map(([title, body]) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <h3 className="text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{body}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="supplier-decision-brief" className="rounded-2xl border border-primary/20 bg-white p-6 sm:p-8">
          <h2 id="supplier-decision-brief" className="font-serif text-3xl font-bold text-slate-950">{c.briefTitle}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-700">{c.brief}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={inquiry} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 text-sm font-bold text-white hover:bg-primary-darker">
              {c.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
            <a href={c.guidanceUrl} className="inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4">{c.guidance}</a>
          </div>
        </section>
        <section aria-labelledby="supplier-related">
          <h2 id="supplier-related" className="font-serif text-2xl font-bold text-slate-950">{c.relatedTitle}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            <li><Link href="/services/canadian-digital-sovereignty" className="inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4">{c.sovereignty}</Link></li>
            <li><Link href="/services/post-quantum-readiness" className="inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4">{c.postQuantum}</Link></li>
            <li><Link href="/bill-c8-readiness-review" className="inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4">{c.billC8}</Link></li>
          </ul>
        </section>
      </div>
    </div>
  )
}
