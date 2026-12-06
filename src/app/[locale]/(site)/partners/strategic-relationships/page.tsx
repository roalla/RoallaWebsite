import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import PartnersHighlights from '@/components/partners/PartnersHighlights'
import { ServiceDetails } from '@/components/services/ServiceVisualTiles'
import PartnersClosingCta from '@/components/partners/PartnersClosingCta'
import PartnersHubContinue from '@/components/partners/PartnersHubContinue'
import PartnersPageActions from '@/components/partners/PartnersPageActions'
import PartnersProcurementMatrix from '@/components/partners/PartnersProcurementMatrix'
import PartnersProofVignette from '@/components/partners/PartnersProofVignette'
import PartnersRelationshipModel from '@/components/partners/PartnersRelationshipModel'
import PartnersSectionHero from '@/components/partners/PartnersSectionHero'
import PartnersSectionNav from '@/components/partners/PartnersSectionNav'
import PartnersTelarusSection from '@/components/partners/PartnersTelarusSection'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = {
  params: Promise<{ locale: string }>
}

const path = '/partners/strategic-relationships'
const ogImage = '/images/partners/partner-hero-strategic.jpg'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })

  return buildPageMetadata({
    locale,
    path,
    title: t('strategicMetadataTitle'),
    description: t('strategicMetadataDescription'),
    ogImage,
    ogImageAlt: t('strategicRelationshipsTitle'),
  })
}

export default async function StrategicRelationshipsPage({ params }: Props) {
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
            { name: t('strategicRelationshipsTitle') },
          ]),
          webPageJsonLd(locale, path, t('strategicRelationshipsTitle'), t('strategicMetadataDescription')),
        ]}
      />

      <PartnersSectionHero
        pagePath={path}
        eyebrow={t('strategicRelationshipsTitle')}
        title={t('strategicHeroTitle')}
        description={locale === 'fr'
          ? 'Explorez plus de fournisseurs grâce à Telarus et mobilisez le réseau d’alliances au besoin. Vous conservez la décision d’achat.'
          : 'Explore more suppliers through Telarus and bring in Alliance Network specialists when needed. You retain the purchasing decision.'}
        imageSrc={ogImage}
        primaryCta={{
          label: t('strategicPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
      />

      <PartnersSectionNav current={path} />

      <div className="container mx-auto space-y-4 px-4 pb-10 pt-5 sm:space-y-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: tBreadcrumb('home'), href: '/' },
            { label: t('breadcrumbTitle'), href: '/partners' },
            { label: t('strategicRelationshipsTitle') },
          ]}
        />
        <PartnersHighlights page="strategic-relationships" locale={locale} />
        <PartnersTelarusSection />
        <ServiceDetails title={locale === 'fr' ? 'Rôles, responsabilités et exemple' : 'Roles, responsibilities and example'}>
          <PartnersRelationshipModel />
          <PartnersProofVignette imageSrc={ogImage} pagePath={path} />
        </ServiceDetails>
        <PartnersProcurementMatrix telarusOnly />
        <ServiceDetails title={locale === 'fr' ? 'Partager, imprimer ou poursuivre' : 'Share, print or explore further'}>
          <PartnersPageActions pagePath={path} pageTitle={t('strategicRelationshipsTitle')} />
          <div className="mt-4"><PartnersHubContinue /></div>
        </ServiceDetails>
      </div>

      <PartnersClosingCta
        pagePath={path}
        title={t('strategicCloseTitle')}
        body={t('strategicCloseBody')}
        primaryCta={{
          label: t('strategicPrimaryCta'),
          href: { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } },
        }}
        secondaryCta={{
          label: t('strategicSecondaryCta'),
          href: '/tools/technology-decision-brief',
        }}
      />
    </div>
  )
}
