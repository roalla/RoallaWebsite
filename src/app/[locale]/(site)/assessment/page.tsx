import React from 'react'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Breadcrumb from '@/components/Breadcrumb'
import InteractiveAssessment from '@/components/InteractiveAssessment'
import AssessmentFAQ from '@/components/assessment/AssessmentFAQ'
import JsonLd from '@/components/JsonLd'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'assessmentPage' })

  return buildPageMetadata({
    locale,
    path: '/assessment',
    title: t('metadataTitle'),
    description: t('metadataDescription'),
  })
}

export default async function AssessmentPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('assessmentPage')
  const tBc = await getTranslations('breadcrumb')

  return (
    <div className="s27 page-shell">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: tBc('home'), path: '' },
            { name: tBc('assessment') },
          ]),
          webPageJsonLd(locale, '/assessment', t('title'), t('metadataDescription')),
        ]}
      />
      <section data-header-tone="dark" className="bg-aurora relative isolate overflow-hidden text-white">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 lg:px-8 lg:pb-20 lg:pt-36">
          <div className="[&_a]:text-white/75 [&_a:hover]:text-white [&_li]:text-white/75 [&_span]:text-white/75">
            <Breadcrumb items={[{ label: tBc('home'), href: '/' }, { label: tBc('assessment') }]} />
          </div>
          <div className="mx-auto mt-6 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">{t('preview')}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] sm:text-5xl">{t('title')}</h1>
            <p className="mt-5 text-lg text-white/75">{t('description')}</p>
            <p className="mt-3 text-sm text-white/65">{t('whatHappensNext')}</p>
          </div>
        </div>
      </section>
      <div className="bg-ink-900/[0.03]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <InteractiveAssessment />
          <AssessmentFAQ />
        </div>
      </div>
    </div>
  )
}
