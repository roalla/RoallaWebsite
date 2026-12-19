import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Breadcrumb from '@/components/Breadcrumb'
import JsonLd from '@/components/JsonLd'
import Reveal from '@/components/motion/Reveal'
import StickyMobileCTA from '@/components/StickyMobileCTA'
import { ServiceDetails } from '@/components/services/ServiceVisualTiles'
import PartnersBrandLockup from '@/components/partners/PartnersBrandLockup'
import PartnersClosingCta from '@/components/partners/PartnersClosingCta'
import PartnersDirectoryList from '@/components/partners/PartnersDirectoryList'
import PartnersHashRedirect from '@/components/partners/PartnersHashRedirect'
import PartnersLogoStrip from '@/components/partners/PartnersLogoStrip'
import PartnersTelarusSection from '@/components/partners/PartnersTelarusSection'
import PartnersTrackLink from '@/components/partners/PartnersTrackLink'
import { buildPageMetadata } from '@/lib/page-metadata'
import { partnersSimpleContent } from '@/lib/partners-simple-content'
import { breadcrumbJsonLd, ecosystemItemListJsonLd, webPageJsonLd } from '@/lib/structured-data'
import { ecosystemKeys } from '@/lib/technologyEcosystem'

type Props = {
  params: Promise<{ locale: string }>
}

const contactHref = { pathname: '/contact', query: { intent: 'consulting', focus: 'technology' } } as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })

  return buildPageMetadata({
    locale,
    path: '/partners',
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    ogImage: '/images/partners/partner-outcome-access.webp',
    ogImageAlt: t('outcome1Alt'),
  })
}

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params
  const copy = partnersSimpleContent[locale === 'fr' ? 'fr' : 'en']
  const t = await getTranslations({ locale, namespace: 'partnersPlatforms' })
  const tEco = await getTranslations({ locale, namespace: 'home.technologyEcosystem' })
  const tBreadcrumb = await getTranslations('breadcrumb')
  const tCommon = await getTranslations('common')
  const jumps = [
    { href: '#technology-providers', label: copy.jumps.providers },
    { href: '#strategic-relationships', label: copy.jumps.network },
    { href: '#independence', label: copy.jumps.independence },
  ]

  return (
    <div className="page-shell">
      <PartnersHashRedirect />
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: tBreadcrumb('home'), path: '' },
            { name: t('breadcrumbTitle') },
          ]),
          webPageJsonLd(locale, '/partners', copy.title, t('metadataDescription')),
          ecosystemItemListJsonLd(
            locale,
            copy.title,
            ecosystemKeys.map((key) => ({
              id: key === 'telarus' ? 'strategic-relationships' : key,
              name: tEco(`${key}.name`),
              description: `${tEco(`${key}.relationship`)} — ${tEco(`${key}.need`)}`,
            })),
          ),
        ]}
      />

      <header
        data-header-tone="dark"
        className="relative isolate overflow-hidden bg-[#090b0e] px-4 pb-14 pt-28 text-white sm:px-6 lg:px-8 lg:pb-16 lg:pt-36"
      >
        <Image
          src="/images/partners/partner-outcome-access.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#050608] via-[#050608]/92 to-[#050608]/55" aria-hidden />
        <div className="mx-auto max-w-7xl">
          <Reveal when="mount" className="max-w-3xl">
            <PartnersBrandLockup companyName={tCommon('companyName')} label={t('brandAdvisorLabel')} size="lg" tone="dark" />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-primary-light">{copy.eyebrow}</p>
            <h1 className="mt-4 font-serif text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{copy.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PartnersTrackLink
                href={contactHref}
                event="partners_hero_cta"
                eventParams={{ path: '/partners', slot: 'primary' }}
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-gold px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-gold-light"
              >
                {copy.primaryCta}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </PartnersTrackLink>
              <PartnersTrackLink
                href="/partners/evaluation-standard"
                event="partners_hero_cta"
                eventParams={{ path: '/partners', slot: 'secondary' }}
                className="inline-flex min-h-12 items-center justify-center px-2 text-sm font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline"
              >
                {copy.secondaryCta}
              </PartnersTrackLink>
            </div>
          </Reveal>
        </div>
      </header>

      <PartnersLogoStrip />

      <div className="container mx-auto px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-20">
        <Breadcrumb items={[{ label: tBreadcrumb('home'), href: '/' }, { label: t('breadcrumbTitle') }]} />

        <nav aria-label={copy.jumpLabel} className="mt-6 flex flex-wrap gap-2">
          {jumps.map((jump) => (
            <a
              key={jump.href}
              href={jump.href}
              className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-primary/50 hover:text-primary-dark"
            >
              {jump.label}
            </a>
          ))}
        </nav>

        <section id="technology-providers" aria-labelledby="partners-providers-heading" className="scroll-mt-28 pt-12">
          <h2 id="partners-providers-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.providersTitle}</h2>
          <p className="mt-2 max-w-3xl leading-7 text-slate-600">{copy.providersIntro}</p>
          <div id="partner-directory" className="mt-6 scroll-mt-28">
            <PartnersDirectoryList groupId="technology-providers" showHeading={false} />
          </div>
        </section>

        <section id="strategic-relationships" aria-labelledby="partners-network-heading" className="scroll-mt-28 pt-14">
          <h2 id="partners-network-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.networkTitle}</h2>
          <p className="mt-2 max-w-3xl leading-7 text-slate-600">{copy.networkIntro}</p>
          <ServiceDetails className="mt-6" title={locale === 'fr' ? 'Voir les détails de Telarus et du réseau Alliance' : 'See Telarus and Alliance Network details'}>
            <PartnersTelarusSection />
          </ServiceDetails>
        </section>

        <section id="independence" aria-labelledby="partners-independence-heading" className="scroll-mt-28 pt-14">
          <h2 id="partners-independence-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.independenceTitle}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {copy.independencePoints.map((point) => (
              <li key={point.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="flex items-center gap-2 font-semibold text-slate-950">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary-dark" aria-hidden />
                  {point.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{point.body}</p>
              </li>
            ))}
          </ul>
          <PartnersTrackLink
            href="/partners/evaluation-standard"
            event="partners_section_nav"
            eventParams={{ path: '/partners/evaluation-standard', location: 'independence_summary' }}
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-dark hover:underline"
          >
            {copy.independenceLink}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </PartnersTrackLink>
        </section>
      </div>

      <PartnersClosingCta
        pagePath="/partners"
        title={copy.closeTitle}
        body={copy.closeBody}
        primaryCta={{ label: copy.primaryCta, href: contactHref }}
      />

      <StickyMobileCTA
        label={copy.primaryCta}
        sublabel={tCommon('ctaSubtext')}
        intent="consulting"
        focus="technology"
        brandMark
        analyticsEvent="partners_sticky_cta"
        analyticsParams={{ path: '/partners' }}
      />
    </div>
  )
}
