import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { Link } from '@/i18n/navigation'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from '@/lib/structured-data'

const path = '/services/small-business-security-privacy-checkup'
type Props = { params: Promise<{ locale: string }> }

const copy = {
  en: {
    home: 'Home',
    parent: 'Business Technology Risk',
    name: 'Small Business Security & Privacy Checkup',
    title: 'Protect your business and your customers’ information.',
    intro: 'Find out what’s working, where you’re exposed, and which three fixes to tackle first. This checkup is for small teams that handle sensitive client information without a dedicated security or privacy lead.',
    description: 'A practical security and privacy checkup for small Canadian businesses. Review account access, backups, and customer information, then get three priorities.',
    cta: 'Request a small-business checkup',
    goal: 'Review security and privacy for our small business and identify the first three fixes.',
    reviewTitle: 'What we check',
    checks: [
      ['Can someone get into your accounts?', 'Review account access, admin privileges, and two-step verification for your core tools, such as business email, shared files, or client software.'],
      ['Could you recover your files?', 'Check what’s backed up, whether a restore has been tested, and who would get your team working again.'],
      ['How do you handle customer information?', 'Review what you collect, where it’s stored, who can access it, how it’s shared, and when it’s deleted. Check whether your privacy policy reflects what your team actually does.'],
    ],
    fit: 'A practical starting point for bookkeeping and accounting firms, recruiting agencies, and other small service businesses that handle sensitive client records.',
    planTitle: 'You get a one-page action plan',
    plan: 'See your three highest-priority fixes, who should handle each one, and where your IT provider or a privacy specialist can help.',
    scope: 'The checkup covers one business and its core tools. We confirm the scope and fixed price after a free fit review.',
    guide: 'Read what small businesses should protect first',
  },
  fr: {
    home: 'Accueil',
    parent: 'Risques technologiques d’affaires',
    name: 'Bilan de sécurité et de confidentialité pour petites entreprises',
    title: 'Protégez votre entreprise et les renseignements de vos clients.',
    intro: 'Voyez ce qui fonctionne, où se trouvent les risques et quelles sont les trois premières mesures à prendre. Ce bilan s’adresse aux petites équipes qui traitent des renseignements sensibles sans spécialiste attitré en sécurité ou en protection de la vie privée.',
    description: 'Un bilan pratique pour les petites entreprises canadiennes. Examinez les accès, les sauvegardes et les renseignements clients, puis établissez trois priorités.',
    cta: 'Demander un bilan pour petite entreprise',
    goal: 'Évaluer la sécurité et la confidentialité de notre petite entreprise et déterminer les trois premières mesures à prendre.',
    reviewTitle: 'Ce que nous vérifions',
    checks: [
      ['Vos comptes sont-ils bien protégés?', 'Passez en revue les accès, les droits d’administration et la vérification en deux étapes de vos outils essentiels, comme le courriel, les fichiers partagés ou les logiciels de gestion de la clientèle.'],
      ['Pourriez-vous récupérer vos fichiers?', 'Vérifiez ce qui est sauvegardé, si la restauration a été testée et qui aiderait votre équipe à reprendre ses activités.'],
      ['Comment traitez-vous les renseignements de vos clients?', 'Examinez ce que vous recueillez, où vous le conservez, qui y accède, comment vous le communiquez et quand vous le supprimez. Vérifiez si votre politique de confidentialité correspond à vos pratiques.'],
    ],
    fit: 'Un point de départ pour les cabinets de tenue de livres et de comptabilité, les agences de recrutement et les autres petites entreprises de services qui traitent des dossiers clients sensibles.',
    planTitle: 'Vous recevez un plan d’action d’une page',
    plan: 'Voyez les trois mesures prioritaires, qui devrait s’en charger et où votre fournisseur TI ou un spécialiste de la protection de la vie privée peut aider.',
    scope: 'Le bilan couvre une entreprise et ses outils essentiels. Nous confirmons la portée et le prix fixe après un premier échange gratuit.',
    guide: 'Lire ce que les petites entreprises devraient protéger en priorité',
  },
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const c = copy[locale === 'fr' ? 'fr' : 'en']
  return buildPageMetadata({ locale, path, title: `${c.name} | ROALLA`, description: c.description })
}

export default async function SmallBusinessSecurityPrivacyPage({ params }: Props) {
  const { locale } = await params
  const language = locale === 'fr' ? 'fr' : 'en'
  const c = copy[language]
  const inquiry = {
    pathname: '/contact' as const,
    query: { intent: 'security', offer: "small-business-security-privacy-checkup", from_page: path, goal: c.goal },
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
          { name: c.parent, path: '/services/business-technology-risk' },
          { name: c.name },
        ]),
      ]} />
      <section data-header-tone="dark" className="bg-slate-950 px-4 pb-16 pt-28 text-white sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{c.name}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">{c.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{c.intro}</p>
          <Link href={inquiry} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200">
            {c.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        <section aria-labelledby="checkup-review">
          <h2 id="checkup-review" className="font-serif text-3xl font-bold text-slate-950">{c.reviewTitle}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">{c.fit}</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {c.checks.map(([title, body]) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <h3 className="text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{body}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="checkup-plan" className="rounded-2xl border border-primary/20 bg-white p-6 sm:p-8">
          <h2 id="checkup-plan" className="font-serif text-3xl font-bold text-slate-950">{c.planTitle}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-700">{c.plan}</p>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">{c.scope}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={inquiry} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 text-sm font-bold text-white hover:bg-primary-darker">
              {c.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
            <Link
              href={{ pathname: '/insights/[slug]', params: { slug: 'small-business-cybersecurity-priorities' } }}
              className="inline-flex min-h-11 items-center font-semibold text-primary-dark underline underline-offset-4"
            >
              {c.guide}
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
