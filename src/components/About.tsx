'use client'

import React from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import {
  ArrowRight,
  Award,
  ChevronRight,
  Linkedin,
  MapPin,
  Quote,
} from 'lucide-react'
import { Link } from '@/i18n/navigation'
import ScheduleButton from './ScheduleButton'
import Reveal from './motion/Reveal'
import FounderPortrait from './about/FounderPortrait'
import { heroSecondaryClass } from './site2027/PageHero'

const faqKeys = ['faq1', 'faq2', 'faq3', 'faq4'] as const
const testimonialKeys = ['testimonial1', 'testimonial2'] as const
const todayServices = [
  { key: 'todayServiceAiTeam', href: '/services/ai-business-team' },
  { key: 'todayServiceWebsites', href: '/website-design' },
  { key: 'todayServiceSecurity', href: '/services/security-risk-compliance' },
  { key: 'todayServiceAutomation', href: '/services/automation' },
] as const

const LINKEDIN_URL = 'https://www.linkedin.com/in/stevenrobin/'

const lightSecondaryClass =
  'inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-900 transition hover:border-primary hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'

const About = () => {
  const t = useTranslations('about')
  const tBreadcrumb = useTranslations('breadcrumb')
  const proofPoints = [1, 2, 3, 4].map((index) => ({
    value: t(`proof${index}Value`),
    label: t(`proof${index}Label`),
  }))
  const qualifications = [1, 2, 3, 4, 5, 6].map((index) => ({
    title: t(`qualification${index}Title`),
    description: t(`qualification${index}Desc`),
  }))
  const todayPoints = [1, 2, 3].map((index) => ({
    title: t(`today${index}Title`),
    description: t(`today${index}Desc`),
  }))
  const storyParagraphs = [t('founderBio2'), t('founderBio3'), t('founderBio4'), t('founderBio5')]

  return (
    <div id="about" className="bg-white">
      <section className="bg-[#f7f8fa]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-20 lg:pt-36">
          <nav aria-label={tBreadcrumb('label')} className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
              <li>
                <Link href="/" className="hover:text-slate-900">{tBreadcrumb('home')}</Link>
              </li>
              <li className="flex items-center gap-1.5 text-slate-900">
                <ChevronRight className="size-3.5 text-slate-400" aria-hidden />
                <span aria-current="page">{tBreadcrumb('about')}</span>
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal when="mount" className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary-dark sm:text-sm">
                <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
                {t('heroBadge')}
              </p>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.05] text-slate-950 md:text-5xl lg:text-[3.5rem]">
                {t('title')}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl">
                {t('subtitle')}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-500">
                {t('heroSupport')}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ScheduleButton variant="hero" icon>
                  {t('ctaButton')}
                </ScheduleButton>
                <Link href="/services/portfolio" className={lightSecondaryClass}>
                  {t('workCta')}
                </Link>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('linkedinCta')}
                  className={lightSecondaryClass}
                >
                  <Linkedin aria-hidden="true" className="h-5 w-5" />
                  LinkedIn
                </a>
              </div>
            </Reveal>

            <Reveal when="mount" delayMs={140} as="article" aria-label={`${t('founderName')}, ${t('founderRole')}`}>
              <FounderPortrait
                name={t('founderName')}
                alt={t('founderPhotoAlt')}
                caption={t('founderTagline')}
              />
            </Reveal>
          </div>

          <Reveal when="mount" delayMs={220} className="mt-12 max-w-3xl border-t border-slate-200 pt-8">
            <p className="text-base leading-relaxed text-slate-600 md:text-lg">{t('founderBio1')}</p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="recognition-heading" className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-start lg:px-8 lg:py-12">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold-dark">
            <Award aria-hidden="true" className="h-6 w-6" />
          </span>
          <div>
            <h2 id="recognition-heading" className="font-serif text-2xl font-bold text-slate-900">
              {t('recognitionTitle')}
            </h2>
            <p className="mt-2 max-w-4xl leading-relaxed text-slate-700">{t('recognitionDesc1')}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-heading" className="bg-[#f7f8fa] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-dark">{t('proofEyebrow')}</p>
            <h2 id="experience-heading" className="mt-3 font-serif text-3xl font-bold text-slate-900 md:text-4xl">
              {t('proofTitle')}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {proofPoints.map((proof, index) => (
              <Reveal key={proof.label} delayMs={index * 70} className="border-t-2 border-primary-dark/70 pt-6">
                <p className="font-serif text-4xl font-bold tracking-tight text-slate-900 xl:text-5xl">{proof.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{proof.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="today-heading" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-dark">{t('todayEyebrow')}</p>
              <h2 id="today-heading" className="mt-3 font-serif text-3xl font-bold text-slate-900 md:text-4xl">
                {t('todayTitle')}
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">{t('todayIntro')}</p>
              <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src="/images/team/steven-robin-working.webp"
                  alt={t('workingPhotoAlt')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 28rem"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-8 text-sm font-semibold text-slate-500">{t('todayServicesLabel')}</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {todayServices.map((service) => (
                  <li key={service.key}>
                    <Link
                      href={service.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:border-primary hover:text-primary-dark"
                    >
                      {t(service.key)}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <ol className="space-y-8">
              {todayPoints.map((point, index) => (
                <Reveal key={point.title} as="li" delayMs={index * 80} className="border-t-2 border-primary-dark/70 pt-5">
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary-dark">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{point.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{point.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-heading" className="bg-[#f7f8fa] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <h2 id="story-heading" className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">
              {t('storyTitle')}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {storyParagraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 40)} delayMs={index * 70} className="border-t-2 border-primary-dark/70 pt-6">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary-dark">0{index + 1}</p>
                <p className="mt-4 leading-relaxed text-slate-700">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="testimonials-heading" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-dark">{t('testimonialsEyebrow')}</p>
            <h2 id="testimonials-heading" className="mt-3 font-serif text-3xl font-bold text-slate-900 md:text-4xl">
              {t('testimonialsTitle')}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            {testimonialKeys.map((key, index) => (
              <Reveal key={key} as="figure" delayMs={index * 90} className="border-t border-slate-200 pt-8">
                <Quote aria-hidden="true" className="h-8 w-8 text-primary/40" />
                <blockquote className="mt-5 font-serif text-xl leading-relaxed text-slate-800 md:text-2xl">
                  <p>{t(`${key}Quote`)}</p>
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold text-slate-950">{t(`${key}Name`)}</span>
                  <span className="mt-1 block text-sm text-slate-500">{t(`${key}Role`)}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
          <Reveal delayMs={160} className="mt-10 text-sm text-slate-500">
            <p>
              {t('testimonialsNote')}{' '}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-dark underline-offset-4 hover:underline"
              >
                {t('testimonialsLink')}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="qualifications-heading" className="bg-[#f7f8fa] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <h2 id="qualifications-heading" className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">
              {t('qualificationsTitle')}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">{t('qualificationsSubtitle')}</p>
          </Reveal>

          <dl className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
            {qualifications.map((qualification, index) => (
              <Reveal
                key={qualification.title}
                delayMs={index * 40}
                className="grid gap-3 py-7 md:grid-cols-[16rem_1fr] md:gap-10"
              >
                <dt className="font-serif text-lg font-bold text-slate-900">{qualification.title}</dt>
                <dd className="leading-relaxed text-slate-600">{qualification.description}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delayMs={180} className="mt-10">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-primary-dark underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Linkedin aria-hidden="true" className="h-5 w-5" />
              {t('linkedinCta')}
            </a>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="about-faq-heading" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Reveal>
            <h2 id="about-faq-heading" className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">
              {t('faqTitle')}
            </h2>
          </Reveal>
          <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {faqKeys.map((key, index) => (
              <Reveal as="div" key={key} delayMs={index * 40} className="py-6">
                <dt className="font-serif text-lg font-bold text-slate-900">{t(`${key}Q`)}</dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{t(`${key}A`)}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#f7f8fa] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="s27 bg-aurora relative isolate overflow-hidden rounded-3xl px-8 py-14 text-center text-white shadow-xl md:px-14">
            <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
            <h2 className="font-serif text-2xl font-bold md:text-3xl">{t('ctaTitle')}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">{t('ctaSubtitle')}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ScheduleButton variant="hero" icon>
                {t('ctaButton')}
              </ScheduleButton>
              <Link href="/services/portfolio" className={heroSecondaryClass}>
                {t('workCta')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default About
