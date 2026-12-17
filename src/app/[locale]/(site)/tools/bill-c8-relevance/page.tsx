import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import BillC8RelevanceBrief from '@/components/tools/BillC8RelevanceBrief'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = { params: Promise<{ locale: string }> }

const path = '/tools/bill-c8-relevance'

const content = {
  en: {
    metadataTitle: 'Bill C-8 / CCSPA Relevance Check | ROALLA',
    metadataDescription:
      'Six questions to estimate whether Canada’s Bill C-8 (CCSPA) or customer supply-chain flow-down reaches your organization—then a clear path to ROALLA readiness analysis. Informational only, not legal advice.',
    eyebrow: 'Free planning tool',
    title: 'Is Bill C-8 relevant to you?',
    subtitle:
      'Six questions on exposure and pressure. Instant on-page result—then a path to ROALLA analysis if flow-down or questionnaires are likely.',
    home: 'Home',
    tools: 'Tools',
    faqTitle: 'Bill C-8 relevance questions',
    faqs: [
      [
        'Will this tool decide if we are designated under Bill C-8?',
        'No. Designation and legal applicability belong with qualified counsel and the regulator. This helper only estimates whether exposure or customer pressure is likely so you can choose a practical next step.',
      ],
      [
        'How is this different from a Bill C-8 readiness review?',
        'This free check is a short directional quiz with an instant result. The Bill C-8 readiness review is a ROALLA analysis engagement focused on ownership, evidence gaps, vendors, and a 90-day plan.',
      ],
      [
        'What should we do if the result is low?',
        'Keep a useful security posture—inventory critical systems and vendors, answer customer questionnaires with current evidence, and revisit Bill C-8 if a vital-sector customer or critical renewal appears.',
      ],
    ] as const,
    relatedTitle: 'Related Bill C-8 resources',
    relatedInsight: 'Read the Bill C-8 readiness insight',
    relatedReview: 'Start the Bill C-8 readiness review',
    relatedSecurity: 'Explore Security, Risk & Compliance',
    relatedGuide: 'Get the EI-49 executive guide',
  },
  fr: {
    metadataTitle: 'Pertinence Bill C-8 / LSTPCCI | ROALLA',
    metadataDescription:
      'Six questions pour estimer si le projet de loi C-8 (LSTPCCI) ou la cascade client de la chaîne d’approvisionnement vous concerne—puis une voie claire vers l’analyse de préparation ROALLA. Information seulement, pas un avis juridique.',
    eyebrow: 'Outil gratuit',
    title: 'Le projet de loi C-8 vous concerne-t-il?',
    subtitle:
      'Six questions sur l’exposition et la pression. Résultat immédiat dans le navigateur—puis orientation vers une analyse ROALLA si la cascade ou les questionnaires sont probables.',
    home: 'Accueil',
    tools: 'Outils',
    faqTitle: 'Questions sur la pertinence de C-8',
    faqs: [
      [
        'Cet outil décidera-t-il si nous sommes désignés sous le projet de loi C-8?',
        'Non. La désignation et l’applicabilité juridique appartiennent aux conseillers qualifiés et au régulateur. Cette aide estime seulement si l’exposition ou la pression client est probable afin de choisir une prochaine étape pratique.',
      ],
      [
        'En quoi cela diffère-t-il d’une revue de préparation Bill C-8?',
        'Cette vérification gratuite est un court questionnaire directionnel avec résultat immédiat. La revue de préparation Bill C-8 est un engagement d’analyse ROALLA axé sur responsabilités, écarts de preuves, fournisseurs et plan de 90 jours.',
      ],
      [
        'Que faire si le résultat est faible?',
        'Maintenez une posture de sécurité utile—inventaire des systèmes et fournisseurs critiques, réponses aux questionnaires avec des preuves actuelles, et revenez à C-8 si un client de secteur vital ou un renouvellement critique apparaît.',
      ],
    ] as const,
    relatedTitle: 'Ressources Bill C-8 connexes',
    relatedInsight: 'Lire l’aperçu de préparation Bill C-8',
    relatedReview: 'Commencer la revue de préparation Bill C-8',
    relatedSecurity: 'Explorer Sécurité, risque et conformité',
    relatedGuide: 'Obtenir le guide EI-49',
  },
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const page = content[locale === 'fr' ? 'fr' : 'en']
  return buildPageMetadata({
    locale,
    path,
    title: page.metadataTitle,
    description: page.metadataDescription,
  })
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  const page = content[locale === 'fr' ? 'fr' : 'en']

  return (
    <div className="page-shell">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: page.home, path: '' },
            { name: page.tools, path: '/tools/estimates' },
            { name: page.eyebrow },
          ]),
          webPageJsonLd(locale, path, page.metadataTitle, page.metadataDescription),
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: page.faqs.map(([question, answer]) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          },
        ]}
      />
      <div className="container mx-auto px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <Breadcrumb
          items={[
            { label: page.home, href: '/' },
            { label: page.tools, href: '/tools/estimates' },
            { label: page.eyebrow },
          ]}
        />
        <header className="mx-auto mt-8 max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-primary-dark">{page.eyebrow}</p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-slate-950 md:text-5xl">{page.title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-700">{page.subtitle}</p>
        </header>
        <div className="mx-auto mt-10 max-w-3xl">
          <BillC8RelevanceBrief locale={locale} />
        </div>

        <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="bill-c8-tool-faq">
          <h2 id="bill-c8-tool-faq" className="font-serif text-2xl font-bold text-slate-950">
            {page.faqTitle}
          </h2>
          <div className="mt-6 space-y-3">
            {page.faqs.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer font-semibold text-slate-900">{question}</summary>
                <p className="mt-3 text-sm leading-7 text-slate-700">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-14 max-w-3xl" aria-labelledby="bill-c8-tool-related">
          <h2 id="bill-c8-tool-related" className="font-serif text-2xl font-bold text-slate-950">
            {page.relatedTitle}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            <li>
              <Link
                href={{ pathname: '/insights/[slug]', params: { slug: 'canada-bill-c8-critical-cyber-systems-readiness' } }}
                className="flex min-h-14 items-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:border-primary"
              >
                {page.relatedInsight}
              </Link>
            </li>
            <li>
              <Link
                href="/bill-c8-readiness-review"
                className="flex min-h-14 items-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:border-primary"
              >
                {page.relatedReview}
              </Link>
            </li>
            <li>
              <Link
                href="/services/security-risk-compliance"
                className="flex min-h-14 items-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:border-primary"
              >
                {page.relatedSecurity}
              </Link>
            </li>
            <li>
              <Link
                href={{ pathname: '/executive-insights', query: { guide: 'bill-c8-critical-cyber-systems-readiness' } }}
                className="flex min-h-14 items-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:border-primary"
              >
                {page.relatedGuide}
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
