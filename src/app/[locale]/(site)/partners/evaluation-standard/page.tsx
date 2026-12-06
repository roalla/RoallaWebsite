import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import PartnersHighlights from '@/components/partners/PartnersHighlights'
import { ServiceDetails } from '@/components/services/ServiceVisualTiles'
import PartnersClosingCta from '@/components/partners/PartnersClosingCta'
import PartnersEnterpriseFaq, { partnersEnterpriseFaqJsonLd } from '@/components/partners/PartnersEnterpriseFaq'
import PartnersEvaluationSection from '@/components/partners/PartnersEvaluationSection'
import PartnersHubContinue from '@/components/partners/PartnersHubContinue'
import PartnersPageActions from '@/components/partners/PartnersPageActions'
import PartnersProofVignette from '@/components/partners/PartnersProofVignette'
import PartnersSectionHero from '@/components/partners/PartnersSectionHero'
import PartnersSectionNav from '@/components/partners/PartnersSectionNav'
import { buildPageMetadata } from '@/lib/page-metadata'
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
    ogImageAlt: t('standardTitle'),
  })
}

export default async function EvaluationStandardPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })
  const tBreadcrumb = await getTranslations('breadcrumb')

  return (
    <div className="page-shell">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: tBreadcrumb('home'), path: '' },
            { name: t('breadcrumbTitle'), path: '/partners' },
            { name: t('standardTitle') },
          ]),
          webPageJsonLd(locale, path, t('standardTitle'), t('evaluationMetadataDescription')),
          partnersEnterpriseFaqJsonLd((key) => t(key)),
        ]}
      />

      <PartnersSectionHero
        pagePath={path}
        eyebrow={t('eyebrow')}
        title={t('standardTitle')}
        description={locale === 'fr'
          ? 'Comparez les options selon les mêmes critères, de la pertinence et de la sécurité au soutien et au coût total.'
          : 'Compare options against the same criteria, from business fit and security to support and total cost.'}
        imageSrc={ogImage}
        primaryCta={{
          label: t('evaluationPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
      />

      <PartnersSectionNav current={path} />

      <div className="container mx-auto space-y-4 px-4 pb-10 pt-5 sm:space-y-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tBreadcrumb('home'), href: '/' },
            { label: t('breadcrumbTitle'), href: '/partners' },
            { label: t('standardTitle') },
          ]}
        />
        <PartnersHighlights page="evaluation-standard" locale={locale} />
        <ServiceDetails title={locale === 'fr' ? 'Méthode, liste de contrôle et outils à imprimer' : 'Method, checklist and printable tools'}>
          <PartnersEvaluationSection />
        </ServiceDetails>
        <ServiceDetails title={locale === 'fr' ? 'Exemple et questions fréquentes' : 'Example and frequently asked questions'}>
          <PartnersProofVignette imageSrc={ogImage} pagePath={path} />
          <PartnersEnterpriseFaq />
        </ServiceDetails>
        <ServiceDetails title={locale === 'fr' ? 'Partager, imprimer ou poursuivre' : 'Share, print or explore further'}>
          <PartnersPageActions pagePath={path} pageTitle={t('standardTitle')} />
          <div className="mt-4"><PartnersHubContinue /></div>
        </ServiceDetails>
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
