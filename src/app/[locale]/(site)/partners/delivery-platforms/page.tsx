import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import PartnersHighlights from '@/components/partners/PartnersHighlights'
import { ServiceDetails } from '@/components/services/ServiceVisualTiles'
import PartnersClosingCta from '@/components/partners/PartnersClosingCta'
import PartnersDirectoryList from '@/components/partners/PartnersDirectoryList'
import PartnersHubContinue from '@/components/partners/PartnersHubContinue'
import PartnersOutcomeVignette from '@/components/partners/PartnersOutcomeVignette'
import PartnersPageActions from '@/components/partners/PartnersPageActions'
import PartnersProofVignette from '@/components/partners/PartnersProofVignette'
import PartnersProcurementMatrix from '@/components/partners/PartnersProcurementMatrix'
import PartnersSectionHero from '@/components/partners/PartnersSectionHero'
import PartnersSectionNav from '@/components/partners/PartnersSectionNav'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = {
  params: Promise<{ locale: string }>
}

const path = '/partners/delivery-platforms'
const ogImage = '/images/partners/partner-hero-delivery.jpg'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })

  return buildPageMetadata({
    locale,
    path,
    title: t('deliveryPlatformsMetadataTitle'),
    description: t('deliveryPlatformsMetadataDescription'),
    ogImage,
    ogImageAlt: t('deliveryPlatformsTitle'),
  })
}

export default async function DeliveryPlatformsPage({ params }: Props) {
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
            { name: t('deliveryPlatformsTitle') },
          ]),
          webPageJsonLd(locale, path, t('deliveryPlatformsTitle'), t('deliveryPlatformsMetadataDescription')),
        ]}
      />

      <PartnersSectionHero
        pagePath={path}
        eyebrow={t('organizationsEyebrow')}
        title={t('deliveryPlatformsTitle')}
        description={locale === 'fr'
          ? 'Trouvez du soutien spécialisé pour la mise en œuvre, les services gérés ou les communications, et voyez le rôle de chaque organisation.'
          : 'Find specialist support for implementation, managed services or communications, and see the role each organization can play.'}
        jumpLink={{ href: '#partner-directory', label: locale === 'fr' ? 'Voir le répertoire' : 'Browse the directory' }}
        imageSrc={ogImage}
        tone="slate"
        primaryCta={{
          label: t('deliveryPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
      />

      <PartnersSectionNav current={path} />

      <div className="container mx-auto space-y-4 px-4 pb-10 pt-5 sm:space-y-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tBreadcrumb('home'), href: '/' },
            { label: t('breadcrumbTitle'), href: '/partners' },
            { label: t('deliveryPlatformsTitle') },
          ]}
        />
        <PartnersHighlights page="delivery-platforms" locale={locale} />
        <div id="partner-directory" className="scroll-mt-24">
          <PartnersDirectoryList groupId="delivery-platforms" />
        </div>
        <PartnersProcurementMatrix groupId="delivery-platforms" />
        <ServiceDetails title={locale === 'fr' ? 'Voir des exemples' : 'See examples'}>
          <div className="space-y-6">
            <PartnersProofVignette imageSrc={ogImage} pagePath={path} />
            <PartnersOutcomeVignette imageSrc="/images/partners/partner-outcome-access.webp" pagePath={path} />
          </div>
        </ServiceDetails>
        <ServiceDetails title={locale === 'fr' ? 'Partager, imprimer ou poursuivre' : 'Share, print or explore further'}>
          <PartnersPageActions pagePath={path} pageTitle={t('deliveryPlatformsTitle')} />
          <div className="mt-4"><PartnersHubContinue /></div>
        </ServiceDetails>
      </div>

      <PartnersClosingCta
        pagePath={path}
        title={t('deliveryCloseTitle')}
        body={t('deliveryCloseBody')}
        primaryCta={{
          label: t('deliveryPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
        secondaryCta={{
          label: t('deliverySecondaryCta'),
          href: '/services/digital',
        }}
      />
    </div>
  )
}
