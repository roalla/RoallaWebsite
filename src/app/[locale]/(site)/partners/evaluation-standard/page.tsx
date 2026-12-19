import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import { Link } from '@/i18n/navigation'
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
const contactHref = { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } } as const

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
        primaryCta={{ label: t('evaluationPrimaryCta'), href: contactHref }}
      />

      <div className="container mx-auto space-y-12 px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tBreadcrumb('home'), href: '/' },
            { label: t('breadcrumbTitle'), href: '/partners' },
            { label: copy.title },
          ]}
        />

        <section id="evaluation" aria-labelledby="independence-evaluation-heading" className="scroll-mt-28">
          <h2 id="independence-evaluation-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.evaluationTitle}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white" aria-hidden>
                  {index + 1}
                </span>
                <p className="mt-3 font-semibold text-slate-950">{step.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="compensation" aria-labelledby="independence-compensation-heading" className="scroll-mt-28">
          <h2 id="independence-compensation-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.compensationTitle}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {copy.facts.map((fact) => (
              <li key={fact.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="flex items-center gap-2 font-semibold text-slate-950">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary-dark" aria-hidden />
                  {fact.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{fact.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <PartnersEnterpriseFaq title={copy.faqTitle} />

        <ServiceDetails id="procurement" title={copy.procurementTitle}>
          <PartnersEvaluationSection />
          <PartnersCompensationSection />
          <PartnersGovernanceBands variant="disclosure" />
          <PartnersProcurementMatrix />
        </ServiceDetails>

        <Link href="/partners" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary-dark hover:underline">
          {copy.backLink}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <PartnersClosingCta
        pagePath={path}
        title={copy.closeTitle}
        body={copy.closeBody}
        primaryCta={{ label: t('evaluationPrimaryCta'), href: contactHref }}
      />
    </div>
  )
}
