import React from 'react'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import About from '@/components/About'
import JsonLd from '@/components/JsonLd'
import { buildPageMetadata } from '@/lib/page-metadata'
import { serviceMiniFaqJsonLd } from '@/lib/service-faq-jsonld'
import { aboutPageJsonLd, breadcrumbJsonLd, founderPersonJsonLd } from '@/lib/structured-data'

const ABOUT_FAQ_KEYS = ['faq1', 'faq2', 'faq3', 'faq4'] as const

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })

  return buildPageMetadata({
    locale,
    path: '/about',
    title: t('metadataTitle'),
    description: t('metadataDescription'),
  })
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('breadcrumb')
  const tAbout = await getTranslations('about')

  return (
    <div className="page-shell">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: t('home'), path: '' },
            { name: t('about') },
          ]),
          aboutPageJsonLd(locale, tAbout('metadataDescription')),
          founderPersonJsonLd(locale, tAbout('founderBio1')),
          serviceMiniFaqJsonLd((key) => tAbout(key), ABOUT_FAQ_KEYS),
        ]}
      />
      <About />
    </div>
  )
}
