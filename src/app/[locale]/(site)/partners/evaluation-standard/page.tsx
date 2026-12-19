import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import { Link } from '@/i18n/navigation'
import PartnersHighlights from '@/components/partners/PartnersHighlights'
import { ServiceDetails } from '@/components/services/ServiceVisualTiles'
import PartnersClosingCta from '@/components/partners/PartnersClosingCta'
import PartnersCompensationSection from '@/components/partners/PartnersCompensationSection'
import PartnersEnterpriseFaq, { partnersEnterpriseFaqJsonLd } from '@/components/partners/PartnersEnterpriseFaq'
import PartnersEvaluationSection from '@/components/partners/PartnersEvaluationSection'
import PartnersGovernanceBands from '@/components/partners/PartnersGovernanceBands'
import PartnersProcurementMatrix from '@/components/partners/PartnersProcurementMatrix'
import PartnersSectionHero from '@/components/partners/PartnersSectionHero'
import { buildPageMetadata } from '@/lib/page-metadata'
import { partnersSimpleContent } from '@/lib/partners-simple-content'
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = {
  params: Promise<{ locale: string }>
}

const path = '/partners/evaluation-standard'
const ogImage = '/images/partners/partner-hero-evaluation.jpg'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })

  return buildPageMetadata({
    locale,
    path,
    title: t('evaluationMetadataTitle'),
    description: t('evaluationMetadataDescription'),
    ogImage,
    ogImageAlt: partnersSimpleContent.independencePage[locale === 'fr' ? 'fr' : 'en'].title,
  })
}

export default async function IndependencePage({ params }: Props) {
  const { locale } = await params
  const copy = partnersSimpleContent.independencePage[locale === 'fr' ? 'fr' : 'en']
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })
  const tBreadcrumb = await getTranslations('breadcrumb')

  return (
    <div className="page-shell">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: tBreadcrumb('home'), path: '' },
            { name: t('breadcrumbTitle'), path: '/partners' },
            { name: copy.title },
          ]),
          webPageJsonLd(locale, path, copy.title, t('evaluationMetadataDescription')),
          partnersEnterpriseFaqJsonLd((key) => t(key)),
        ]}
      />

      <PartnersSectionHero
        pagePath={path}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        imageSrc={ogImage}
        primaryCta={{
          label: t('evaluationPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
      />

      <div className="container mx-auto space-y-8 px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tBreadcrumb('home'), href: '/' },
            { label: t('breadcrumbTitle'), href: '/partners' },
            { label: copy.title },
          ]}
        />

        <ul className="grid gap-3 md:grid-cols-3">
          {copy.summary.map((item) => (
            <li key={item} className="flex gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm font-semibold leading-6 text-slate-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" aria-hidden />
              {item}
            </li>
          ))}
        </ul>

        <section id="evaluation" aria-labelledby="independence-evaluation-heading" className="scroll-mt-28 space-y-4">
          <h2 id="independence-evaluation-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.evaluationTitle}</h2>
          <PartnersHighlights page="evaluation-standard" locale={locale} />
          <ServiceDetails title={locale === 'fr' ? 'Méthode complète, liste de contrôle et outils à imprimer' : 'Full method, checklist and printable tools'}>
            <PartnersEvaluationSection />
          </ServiceDetails>
        </section>

        <section id="compensation" aria-labelledby="independence-compensation-heading" className="scroll-mt-28 space-y-4">
          <h2 id="independence-compensation-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.compensationTitle}</h2>
          <PartnersHighlights page="compensation" locale={locale} />
          <ServiceDetails title={locale === 'fr' ? 'Modalités et engagements de divulgation' : 'Fee terms and disclosure commitments'}>
            <PartnersCompensationSection />
            <PartnersGovernanceBands variant="disclosure" />
          </ServiceDetails>
          <PartnersProcurementMatrix />
        </section>

        <ServiceDetails title={copy.faqTitle}>
          <PartnersEnterpriseFaq />
        </ServiceDetails>

        <Link href="/partners" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary-dark hover:underline">
          {copy.backLink}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <PartnersClosingCta
        pagePath={path}
        title={t('evaluationCloseTitle')}
        body={t('evaluationCloseBody')}
        primaryCta={{
          label: t('evaluationPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
        secondaryCta={{
          label: t('evaluationSecondaryCta'),
          href: '/tools/technology-decision-brief',
        }}
      />
    </div>
  )
}
