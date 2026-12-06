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

const path = '/partners/technology-providers'
const ogImage = '/images/partners/partner-hero-providers.jpg'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })

  return buildPageMetadata({
    locale,
    path,
    title: t('technologyProvidersMetadataTitle'),
    description: t('technologyProvidersMetadataDescription'),
    ogImage,
    ogImageAlt: t('technologyProvidersTitle'),
  })
}

export default async function TechnologyProvidersPage({ params }: Props) {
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
            { name: t('technologyProvidersTitle') },
          ]),
          webPageJsonLd(locale, path, t('technologyProvidersTitle'), t('technologyProvidersMetadataDescription')),
        ]}
      />

      <PartnersSectionHero
        pagePath={path}
        eyebrow={t('organizationsEyebrow')}
        title={t('technologyProvidersTitle')}
        description={locale === 'fr'
          ? 'Explorez les fournisseurs par besoin d’affaires, puis vérifiez leur pertinence et leur relation avec ROALLA avant de dresser une liste.'
          : 'Browse technology providers by business need, then check their fit and relationship with ROALLA before building a shortlist.'}
        jumpLink={{ href: '#partner-directory', label: locale === 'fr' ? 'Voir le répertoire' : 'Browse the directory' }}
        imageSrc={ogImage}
        primaryCta={{
          label: t('providersPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
      />

      <PartnersSectionNav current={path} />

      <div className="container mx-auto space-y-4 px-4 pb-10 pt-5 sm:space-y-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tBreadcrumb('home'), href: '/' },
            { label: t('breadcrumbTitle'), href: '/partners' },
            { label: t('technologyProvidersTitle') },
          ]}
        />
        <PartnersHighlights page="technology-providers" locale={locale} />
        <div id="partner-directory" className="scroll-mt-24">
          <PartnersDirectoryList groupId="technology-providers" />
        </div>
        <PartnersProcurementMatrix groupId="technology-providers" />
        <ServiceDetails title={locale === 'fr' ? 'Voir des exemples' : 'See examples'}>
          <div className="space-y-6">
            <PartnersProofVignette imageSrc={ogImage} pagePath={path} />
            <PartnersOutcomeVignette imageSrc="/images/partners/partner-outcome-evaluate.webp" pagePath={path} />
          </div>
        </ServiceDetails>
        <ServiceDetails title={locale === 'fr' ? 'Partager, imprimer ou poursuivre' : 'Share, print or explore further'}>
          <PartnersPageActions pagePath={path} pageTitle={t('technologyProvidersTitle')} />
          <div className="mt-4"><PartnersHubContinue /></div>
        </ServiceDetails>
      </div>

      <PartnersClosingCta
        pagePath={path}
        title={t('providersCloseTitle')}
        body={t('providersCloseBody')}
        primaryCta={{
          label: t('providersPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
        secondaryCta={{
          label: t('providersSecondaryCta'),
          href: '/partners/evaluation-standard',
        }}
      />
    </div>
  )
}
