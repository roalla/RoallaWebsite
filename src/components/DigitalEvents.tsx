'use client'

import React from 'react'
import Image from 'next/image'
import Reveal from './motion/Reveal'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import {
  ArrowRight,
  CheckCircle,
  QrCode,
  CalendarDays,
  Rocket,
  Handshake,
} from 'lucide-react'
import ScheduleButton from './ScheduleButton'
import StickyMobileCTA from './StickyMobileCTA'
import ServiceMiniFAQ from './services/ServiceMiniFAQ'
import ServiceTestimonialBand from './services/ServiceTestimonialBand'
import {
  ServicePageHero,
  ConsultingHeroVisual,
  ServiceAnchorNav,
  ServiceSectionHeading,
  ServicePageCTA,
  serviceCardClass,
  serviceCardIconMotionClass,
  serviceMiniTileClass,
  servicePrimaryLinkClass,
  serviceHeroSecondaryButtonClass,
} from './services/ServicePageSections'

const capabilityIcons = [QrCode, CalendarDays, Handshake] as const
const capabilityAnchors = ['booth', 'microsites', 'sponsors'] as const
const capabilityImages = [
  '/images/insights/library/trade-show-leads-after-qr-scan.opt.webp',
  '/images/services/workshops-hero.opt.webp',
  '/images/services/digital-outcome-launch.opt.webp',
] as const
const formatKeys = ['format1', 'format2', 'format3'] as const
const formatIcons = [CalendarDays, QrCode, Handshake] as const
const methodKeys = ['target', 'offer', 'assets', 'capture', 'followThrough'] as const
const fitKeys = ['fit1', 'fit2', 'fit3'] as const

type EventCapability = {
  title: string
  desc: string
  features: string[]
  ideal: string
  outcome: string
  icon: (typeof capabilityIcons)[number]
  anchor: (typeof capabilityAnchors)[number]
  imageSrc: string
  imageAlt: string
}

function EventCapabilityCard({
  topic,
  t,
}: {
  topic: EventCapability
  t: ReturnType<typeof useTranslations<'digitalEvents'>>
}) {
  return (
    <Reveal as="article" id={topic.anchor} className="scroll-mt-28 h-full">
      <div className={`${serviceCardClass} overflow-hidden group/tile`}>
      <span className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
        <Image
          src={topic.imageSrc}
          alt={topic.imageAlt}
          fill
          loading="lazy"
          unoptimized
          decoding="async"
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-300 group-hover/tile:scale-[1.03]"
        />
      </span>
      <div className="p-6 lg:p-7 flex flex-col flex-1 h-full">
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-11 h-11 shrink-0 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center group-hover:border-primary/30 group-hover:bg-primary/5 transition-colors duration-300 ${serviceCardIconMotionClass}`}
          >
            <topic.icon className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-serif font-bold text-slate-900">{topic.title}</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{topic.desc}</p>
          </div>
        </div>

        <p className="text-sm text-slate-700 border-l-2 border-primary/30 pl-3 mb-4 leading-relaxed">{topic.ideal}</p>

        <p className="text-sm text-slate-700 mb-4">
          <span className="block text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">{t('outcomeLabel')}</span>
          {topic.outcome}
        </p>

        <ul className="space-y-2 mb-5 flex-1">
          {topic.features.map((feature) => (
            <li key={feature} className="flex items-start text-sm text-slate-600">
              <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href={{ pathname: '/contact', query: { intent: 'digital-events' } }}
          className={servicePrimaryLinkClass}
        >
          {t('topicCta')}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </div>
      </div>
    </Reveal>
  )
}

export default function DigitalEvents() {
  const t = useTranslations('digitalEvents')
  const tCommon = useTranslations('common')

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label'), icon: QrCode },
    { value: t('stat2Value'), label: t('stat2Label'), icon: Rocket },
    { value: t('stat3Value'), label: t('stat3Label'), icon: CalendarDays },
  ]

  const capabilities: EventCapability[] = capabilityAnchors.map((anchor, i) => ({
    anchor,
    icon: capabilityIcons[i],
    imageSrc: capabilityImages[i],
    imageAlt: t(`topic${i}ImageAlt` as 'topic0ImageAlt'),
    title: t(`topic${i}Title` as 'topic0Title'),
    desc: t(`topic${i}Desc` as 'topic0Desc'),
    ideal: t(`topic${i}Ideal` as 'topic0Ideal'),
    outcome: t(`topic${i}Outcome` as 'topic0Outcome'),
    features: [t(`topic${i}F1` as 'topic0F1'), t(`topic${i}F2` as 'topic0F2'), t(`topic${i}F3` as 'topic0F3')],
  }))

  return (
    <section id="digital-events" className="section-padding relative">
      <ServicePageHero
        variant="digital"
        eyebrow={t('heroEyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        subtitleHighlight={t('subtitleHighlight')}
        journeyLine={t('heroJourneyLine')}
        stats={stats}
        visual={
          <ConsultingHeroVisual
            icon={QrCode}
            proofTitle={t('heroProofTitle')}
            proofSubtitle={t('heroProofSubtitle')}
            outcomes={[t('heroOutcome1'), t('heroOutcome2'), t('heroOutcome3')]}
          />
        }
        primaryCta={
          <ScheduleButton variant="primary" size="lg" icon intent="digital-events">
            {t('ctaButton')}
          </ScheduleButton>
        }
        secondaryCta={
          <Link href="/services/portfolio" className={serviceHeroSecondaryButtonClass}>
            {t('heroCtaPortfolio')}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        }
        ctaSubtext={tCommon('ctaSubtext')}
      />

      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-10 max-w-3xl">
          <p className="text-slate-600 leading-relaxed">{t('intro')}</p>
        </Reveal>

        <ServiceAnchorNav
          label={t('jumpNavLabel')}
          items={capabilities.map((topic) => ({ id: topic.anchor, label: topic.title }))}
        />

        <section className="mt-12">
          <ServiceSectionHeading
            eyebrow={t('catalogEyebrow')}
            title={t('catalogTitle')}
            description={t('catalogDesc')}
            className="mb-8"
          />
          <div className="grid lg:grid-cols-3 gap-6">
            {capabilities.map((topic) => (
              <EventCapabilityCard key={topic.anchor} topic={topic} t={t} />
            ))}
          </div>
        </section>

        <Reveal as="section" className="mt-16 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:p-8">
          <ServiceSectionHeading title={t('methodTitle')} className="mb-6" />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {methodKeys.map((key, index) => (
              <li key={key}>
                <h3 className="font-semibold text-slate-900"><span className="mr-2 text-primary">0{index + 1}</span>{t(`method.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(`method.${key}.desc`)}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-16 pt-12 border-t border-slate-200">
          <ServiceSectionHeading title={t('formatsTitle')} description={t('formatsDesc')} className="mb-8" />
          <div className="grid sm:grid-cols-3 gap-5">
            {formatKeys.map((key, i) => (
              <div key={key} className={serviceMiniTileClass}>
                <div className={`w-9 h-9 rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center mb-3 group-hover:border-primary/30 group-hover:bg-primary/5 transition-colors duration-300 ${serviceCardIconMotionClass}`}>
                  {React.createElement(formatIcons[i], { className: 'w-4 h-4 text-primary' })}
                </div>
                <p className="font-semibold text-slate-900 text-sm mb-1">{t(`${key}Title` as 'format1Title')}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{t(`${key}Desc` as 'format1Desc')}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-16 rounded-2xl border border-brand-gold/50 bg-brand-gold/10 p-7 lg:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-700">
            {t('sprintEyebrow')}
          </p>
          <div className="mt-3 grid gap-7 lg:grid-cols-[1fr_.9fr]">
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-950">
                {t('sprintTitle')}
              </h2>
              <p className="mt-3 text-slate-700 leading-relaxed">
                {t('sprintDesc')}
              </p>
              <p className="mt-4 text-sm font-semibold text-slate-800">
                {t('sprintTimeline')}
              </p>
            </div>
            <div>
              <ul className="space-y-2">
                {(['sprintAudience', 'sprintAssets', 'sprintCapture', 'sprintScope'] as const).map((key) => <li key={key} className="flex gap-2 rounded-lg bg-white/80 p-3 text-sm text-slate-700"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{t(key)}</li>)}
              </ul>
              <Link href={{ pathname: '/contact', query: { intent: 'digital-events', goal: t('sprintTitle') } }} className="mt-5 inline-flex min-h-[48px] items-center rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark">
                {t('sprintCta')}<ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16 pt-12 border-t border-slate-200 grid lg:grid-cols-2 gap-6">
          <div className="rounded-lg border border-slate-200 bg-white p-6 lg:p-8">
            <h2 className="text-xl font-serif font-bold text-slate-900 mb-4">{t('fitTitle')}</h2>
            <ul className="space-y-3">
              {fitKeys.map((key) => (
                <li key={key} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 lg:p-8 flex flex-col justify-center gap-4">
            <p className="text-slate-700 leading-relaxed text-sm">{t('fitDigitalNote')}</p>
            <Link href="/services/digital" className="inline-flex items-center text-primary font-medium text-sm hover:underline">
              {t('crossLinkDigital')}
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
            <p className="text-slate-700 leading-relaxed text-sm border-t border-slate-200 pt-4">{t('fitPortfolioNote')}</p>
            <Link href="/services/portfolio" className="inline-flex items-center text-primary font-medium text-sm hover:underline">
              {t('crossLinkPortfolio')}
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-16 pt-12 border-t border-slate-200">
          <ServiceSectionHeading title={t('faqTitle')} />
          <ServiceMiniFAQ namespace="digitalEvents" />
        </Reveal>

        <Reveal className="mt-8 rounded-lg border border-slate-200 bg-slate-50 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-dark mb-2">{t('typicalEngagementTitle')}</p>
          <p className="text-sm text-slate-700 leading-relaxed">{t('typicalEngagementDesc')}</p>
        </Reveal>

        <ServiceTestimonialBand />

        <ServicePageCTA
          badge={t('ctaBadge')}
          title={t('ctaTitle')}
          subtitle={t('ctaSubtitle')}
          qualifier={t('ctaQualifier')}
          ctaSubtext={tCommon('ctaSubtext')}
          primaryCta={
            <ScheduleButton variant="secondary" size="lg" icon className="bg-white text-slate-900 hover:bg-slate-100 border-0" intent="digital-events">
              {t('ctaButton')}
            </ScheduleButton>
          }
          links={[
            { href: '/services/digital', label: t('crossLinkDigital') },
            { href: '/services/portfolio', label: t('crossLinkPortfolio') },
          ]}
        />
      </div>
      <StickyMobileCTA label={t('ctaButton')} sublabel={tCommon('ctaSubtext')} />
    </section>
  )
}
