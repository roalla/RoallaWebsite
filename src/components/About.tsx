'use client'

import React from 'react'
import { useTranslations } from 'next-intl'
import {
  ArrowRight,
  Award,
  Bot,
  Building2,
  GraduationCap,
  Headset,
  Layers3,
  Linkedin,
  MapPin,
  Quote,
  Ruler,
  ShieldCheck,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react'
import { Link } from '@/i18n/navigation'
import ScheduleButton from './ScheduleButton'
import Reveal from './motion/Reveal'
import CountUpNumber from './about/CountUpNumber'
import FounderPortrait from './about/FounderPortrait'

const proofIcons = [Building2, Users, Layers3, Award] as const
const qualificationIcons = [ShieldCheck, Bot, Headset, Wrench, GraduationCap, Users] as const
const todayIcons = [UserCheck, Bot, Ruler] as const
const faqKeys = ['faq1', 'faq2', 'faq3', 'faq4'] as const
const testimonialKeys = ['testimonial1', 'testimonial2'] as const
const todayServices = [
  { key: 'todayServiceAiTeam', href: '/services/ai-business-team' },
  { key: 'todayServiceWebsites', href: '/website-design' },
  { key: 'todayServiceSecurity', href: '/services/security-risk-compliance' },
  { key: 'todayServiceAutomation', href: '/services/automation' },
] as const

const LINKEDIN_URL = 'https://www.linkedin.com/in/stevenrobin/'

const About = () => {
  const t = useTranslations('about')
  const proofPoints = proofIcons.map((icon, index) => ({
    value: t(`proof${index + 1}Value`),
    label: t(`proof${index + 1}Label`),
    icon,
  }))
  const qualifications = qualificationIcons.map((icon, index) => ({
    title: t(`qualification${index + 1}Title`),
    description: t(`qualification${index + 1}Desc`),
    icon,
  }))
  const todayPoints = todayIcons.map((icon, index) => ({
    title: t(`today${index + 1}Title`),
    description: t(`today${index + 1}Desc`),
    icon,
  }))
  const storyParagraphs = [t('founderBio2'), t('founderBio3'), t('founderBio4'), t('founderBio5')]

  return (
    <div id="about">
      <section data-header-tone="dark" className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="about-aurora absolute -left-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/25 blur-3xl" />
          <div className="about-aurora about-aurora-slow absolute -bottom-48 -right-24 h-[36rem] w-[36rem] rounded-full bg-brand-gold/10 blur-3xl" />
          <div className="about-aurora about-aurora-offset absolute left-1/2 top-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-primary-dark/25 blur-3xl" />
          <div className="about-grid absolute inset-0" />
        </div>

        <div className="container mx-auto px-4 pb-24 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
          <Reveal when="mount" className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200 sm:text-sm">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-primary-light" />
              {t('heroBadge')}
            </p>
            <h1 className="about-shimmer-text mt-6 font-serif text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
              {t('title')}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
              {t('subtitle')}
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
              {t('heroSupport')}
            </p>
          </Reveal>

          <div className="mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal when="mount" delayMs={120}>
              <FounderPortrait name={t('founderName')} alt={t('founderPhotoAlt')} />
            </Reveal>

            <Reveal when="mount" delayMs={220} as="article" aria-labelledby="founder-heading">
              <h2 id="founder-heading" className="font-serif text-3xl font-extrabold text-white md:text-4xl">
                {t('founderName')}
              </h2>
              <p className="mt-2 text-lg font-semibold text-primary-light">{t('founderRole')}</p>
              <div
                aria-hidden="true"
                className="about-rule mt-5 h-px w-28 bg-gradient-to-r from-primary via-brand-gold to-transparent"
              />
              <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">{t('founderTagline')}</p>
              <p className="mt-5 leading-relaxed text-slate-400">{t('founderBio1')}</p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ScheduleButton
                  variant="secondary"
                  className="border-0 bg-white text-primary-dark hover:bg-slate-100"
                >
                  {t('ctaButton')}
                </ScheduleButton>
                <Link
                  href="/services/portfolio"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-primary hover:bg-white/5"
                >
                  {t('workCta')}
                </Link>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('linkedinCta')}
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-primary hover:bg-white/5"
                >
                  <Linkedin
                    aria-hidden="true"
                    className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:scale-110"
                  />
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-heading" className="bg-slate-50 py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-dark">{t('proofEyebrow')}</p>
            <h2
              id="experience-heading"
              className="mt-3 font-serif text-3xl font-extrabold text-slate-900 md:text-4xl"
            >
              {t('proofTitle')}
            </h2>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {proofPoints.map((proof, index) => (
              <Reveal
                key={proof.label}
                delayMs={index * 80}
                className="about-card about-glow-border group relative rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-7 shadow-card hover:shadow-card-hover"
              >
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-dark transition-transform duration-300 motion-safe:group-hover:scale-110">
                  <proof.icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <CountUpNumber
                  value={proof.value}
                  className="block font-serif text-3xl font-extrabold text-slate-900 xl:text-4xl"
                />
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{proof.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal
            delayMs={200}
            as="div"
            className="mx-auto mt-8 flex max-w-5xl flex-col gap-4 rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50 via-white to-white p-6 sm:flex-row sm:items-start md:p-8"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-gold-dark">
              <Award aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-bold text-slate-900">{t('recognitionTitle')}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{t('recognitionDesc1')}</p>
            </div>
          </Reveal>

          <div className="mx-auto mt-16 max-w-5xl">
            <Reveal className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-dark">
                {t('testimonialsEyebrow')}
              </p>
              <h3 id="testimonials-heading" className="mt-3 font-serif text-2xl font-extrabold text-slate-900 md:text-3xl">
                {t('testimonialsTitle')}
              </h3>
            </Reveal>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {testimonialKeys.map((key, index) => (
                <Reveal
                  key={key}
                  as="figure"
                  delayMs={index * 90}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-card"
                >
                  <Quote aria-hidden="true" className="h-8 w-8 text-primary/40" />
                  <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">
                    <p>{t(`${key}Quote`)}</p>
                  </blockquote>
                  <figcaption className="mt-6 border-t border-slate-100 pt-4">
                    <span className="block font-bold text-slate-900">{t(`${key}Name`)}</span>
                    <span className="block text-sm text-slate-500">{t(`${key}Role`)}</span>
                  </figcaption>
                </Reveal>
              ))}
            </div>
            <Reveal delayMs={180} className="mt-6 text-center text-sm text-slate-500">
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
        </div>
      </section>

      <section aria-labelledby="today-heading" className="bg-white py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-dark">{t('todayEyebrow')}</p>
            <h2 id="today-heading" className="mt-3 font-serif text-3xl font-extrabold text-slate-900 md:text-4xl">
              {t('todayTitle')}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">{t('todayIntro')}</p>
          </Reveal>

          <ul className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {todayPoints.map((point, index) => (
              <Reveal
                key={point.title}
                as="li"
                delayMs={index * 80}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                  <point.icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="font-bold text-slate-900">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.description}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delayMs={220} className="mx-auto mt-10 max-w-5xl text-center">
            <p className="text-sm font-semibold text-slate-500">{t('todayServicesLabel')}</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-3">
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
        </div>
      </section>

      <section aria-labelledby="story-heading" className="relative bg-slate-50 py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal className="text-center">
              <h2 id="story-heading" className="font-serif text-3xl font-extrabold text-slate-900 md:text-4xl">
                {t('storyTitle')}
              </h2>
            </Reveal>

            <div className="relative mt-12 space-y-8 border-l-2 border-slate-200 pl-8">
              {storyParagraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 40)} delayMs={index * 90} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.3rem] top-2 h-3.5 w-3.5 rounded-full border-2 border-slate-50 bg-primary shadow-sm"
                  />
                  <p className="leading-relaxed text-slate-700">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="qualifications-heading" className="bg-white py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 text-center">
            <h2
              id="qualifications-heading"
              className="font-serif text-3xl font-extrabold text-slate-900 md:text-4xl"
            >
              {t('qualificationsTitle')}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-600">{t('qualificationsSubtitle')}</p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {qualifications.map((qualification, index) => (
              <Reveal
                key={qualification.title}
                delayMs={index * 70}
                className="about-card about-glow-border group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-dark transition-transform duration-300 motion-safe:group-hover:scale-110">
                  <qualification.icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="font-bold text-slate-900">{qualification.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{qualification.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={220} className="mt-10 text-center">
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

      <section aria-labelledby="about-faq-heading" className="bg-slate-50 py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2 id="about-faq-heading" className="font-serif text-3xl font-extrabold text-slate-900 md:text-4xl">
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
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="relative isolate mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary-dark via-primary-dark to-primary-darker px-8 py-14 text-center shadow-2xl md:px-14">
            <div
              aria-hidden="true"
              className="about-aurora pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl"
            />
            <h2 className="font-serif text-2xl font-bold text-white md:text-3xl">{t('ctaTitle')}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/90">{t('ctaSubtitle')}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <ScheduleButton
                variant="secondary"
                size="lg"
                className="border-0 bg-white text-primary-dark hover:bg-slate-100"
              >
                {t('ctaButton')}
              </ScheduleButton>
              <Link
                href="/services/portfolio"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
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
