import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import PartnersHighlights from '@/components/partners/PartnersHighlights'
import { ServiceDetails } from '@/components/services/ServiceVisualTiles'
import PartnersClosingCta from '@/components/partners/PartnersClosingCta'
import PartnersCompensationSection from '@/components/partners/PartnersCompensationSection'
import PartnersEnterpriseFaq, { partnersEnterpriseFaqJsonLd } from '@/components/partners/PartnersEnterpriseFaq'
import PartnersGovernanceBands from '@/components/partners/PartnersGovernanceBands'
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

const path = '/partners/compensation'
const ogImage = '/images/partners/partner-hero-compensation.jpg'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })

  return buildPageMetadata({
    locale,
    path,
    title: t('compensationMetadataTitle'),
    description: t('compensationMetadataDescription'),
    ogImage,
    ogImageAlt: t('compensationTitle'),
  })
}

export default async function CompensationPage({ params }: Props) {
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
            { name: t('compensationTitle') },
          ]),
          webPageJsonLd(locale, path, t('compensationTitle'), t('compensationMetadataDescription')),
          partnersEnterpriseFaqJsonLd((key) => t(key)),
        ]}
      />

      <PartnersSectionHero
        pagePath={path}
        eyebrow={t('eyebrow')}
        title={t('compensationTitle')}
        description={locale === 'fr'
          ? 'Voyez quand ROALLA peut être rémunérée, comment les honoraires distincts s’appliquent et ce qui est divulgué avant votre engagement.'
          : 'See when ROALLA may be paid, how separate advisory fees work, and what we disclose before you commit.'}
        imageSrc={ogImage}
        tone="slate"
        primaryCta={{
          label: t('compensationPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
      />

      <PartnersSectionNav current={path} />

      <div className="container mx-auto space-y-4 px-4 pb-10 pt-5 sm:space-y-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tBreadcrumb('home'), href: '/' },
            { label: t('breadcrumbTitle'), href: '/partners' },
            { label: t('compensationTitle') },
          ]}
        />
        <PartnersHighlights page="compensation" locale={locale} />
        <ServiceDetails title={locale === 'fr' ? 'Modalités et engagements de divulgation' : 'Fee terms and disclosure commitments'}>
          <PartnersCompensationSection />
          <PartnersGovernanceBands variant="disclosure" />
        </ServiceDetails>
        <ServiceDetails title={locale === 'fr' ? 'Exemple et questions fréquentes' : 'Example and frequently asked questions'}>
          <PartnersProofVignette imageSrc={ogImage} pagePath={path} />
          <PartnersEnterpriseFaq />
        </ServiceDetails>
        <ServiceDetails title={locale === 'fr' ? 'Partager, imprimer ou poursuivre' : 'Share, print or explore further'}>
          <PartnersPageActions pagePath={path} pageTitle={t('compensationTitle')} />
          <div className="mt-4"><PartnersHubContinue /></div>
        </ServiceDetails>
      </div>

      <PartnersClosingCta
        pagePath={path}
        title={t('compensationCloseTitle')}
        body={t('compensationCloseBody')}
        primaryCta={{
          label: t('compensationPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
        secondaryCta={{
          label: t('compensationSecondaryCta'),
          href: '/tools/technology-decision-brief',
        }}
      />
    </div>
  )
}
