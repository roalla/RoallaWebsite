import React from 'react'
import JsonLd from '@/components/JsonLd'
import type { Metadata } from 'next'
import { getLocale, getTranslations } from 'next-intl/server'
import DigitalBuilds, { digitalServiceGroups } from '@/components/DigitalBuilds'
import SecurityGovernanceFramework from '@/components/services/SecurityGovernanceFramework'
import { buildPageMetadata } from '@/lib/page-metadata'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'brandJourney' })

  return buildPageMetadata({
    locale,
    path: '/services/digital',
    title: t('metadataDigitalTitle'),
    description: t('metadataDigitalDescription'),
  })
}

export default async function DigitalBuildsPage() {
  const tBuilds = await getTranslations('digitalBuilds')
  const locale = await getLocale()
  const pageUrl = `https://www.roalla.com/${locale}/services/digital`

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    inLanguage: locale,
    name: tBuilds('title'),
    description: tBuilds('subtitle'),
    url: pageUrl,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: digitalServiceGroups.flatMap(group => [...group.services]).map(({ key, href }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: tBuilds(`${key}Title`),
        url: `https://www.roalla.com/${locale}${href}`,
      })),
    },
  }

  return (
    <div className="page-shell">
      <JsonLd data={servicesJsonLd} />
      <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent" aria-hidden />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-16">
        <DigitalBuilds />
      </div>
      <SecurityGovernanceFramework locale={locale} service="digital" />
    </div>
  )
}
