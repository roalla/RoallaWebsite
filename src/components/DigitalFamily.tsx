'use client'

import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Boxes, BriefcaseBusiness, Sparkles } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { digitalFamilyProducts } from '@/lib/digital-family'

const relatedServices = [
  { href: '/services/digital-products', key: 'digitalProducts' },
  { href: '/services/automation', key: 'automation' },
  { href: '/website-design', key: 'websites' },
] as const

export default function DigitalFamily() {
  const t = useTranslations('digitalFamily')

  return (
    <div className="bg-white text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_15%,rgba(212,175,55,0.2),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(37,99,235,0.2),transparent_40%)]" aria-hidden />
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28 lg:pt-36">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">{t('eyebrow')}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-7xl">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">{t('intro')}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              {t('exploreProducts')}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <Link
              href="/services/portfolio"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t('viewPortfolio')}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="difference-title" className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-2 lg:px-8">
          <a
            href="#products"
            className="group rounded-2xl border border-brand-gold/30 bg-white p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold-dark"
          >
            <div className="flex items-center gap-3 text-brand-gold-dark">
              <Boxes className="h-5 w-5" aria-hidden />
              <h2 id="difference-title" className="font-serif text-xl font-bold text-slate-950">{t('familyTitle')}</h2>
            </div>
            <p className="mt-3 leading-7 text-slate-600">{t('familyDescription')}</p>
            <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-950 underline decoration-brand-gold decoration-2 underline-offset-4 group-hover:text-brand-gold-dark">
              {t('exploreProducts')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </a>
          <Link
            href="/services/portfolio"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold-dark"
          >
            <div className="flex items-center gap-3 text-slate-700">
              <BriefcaseBusiness className="h-5 w-5" aria-hidden />
              <h2 className="font-serif text-xl font-bold text-slate-950">{t('portfolioTitle')}</h2>
            </div>
            <p className="mt-3 leading-7 text-slate-600">{t('portfolioDescription')}</p>
            <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-950 underline decoration-brand-gold decoration-2 underline-offset-4 group-hover:text-brand-gold-dark">
              {t('viewPortfolio')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        </div>
      </section>

      <section id="products" aria-labelledby="products-title" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">{t('productsEyebrow')}</p>
            <h2 id="products-title" className="mt-3 font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{t('productsTitle')}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{t('productsIntro')}</p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {digitalFamilyProducts.map((product) => (
              <article key={product.id} id={product.id} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-100">
                  <Image
                    src={product.image}
                    alt={t(`products.${product.id}.imageAlt`)}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                    className={`object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02] ${product.imagePosition ?? 'object-center'}`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-dark">{t(`products.${product.id}.category`)}</p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-slate-950">{product.name}</h3>
                  <p className="mt-3 text-base font-semibold leading-6 text-slate-800">{t(`products.${product.id}.outcome`)}</p>
                  <p className="mt-3 flex-1 leading-7 text-slate-600">{t(`products.${product.id}.description`)}</p>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackAnalyticsEvent('digital_family_product_click', {
                      product_id: product.id,
                      product_name: product.name,
                      target_url: product.url,
                      link_location: 'product_card',
                    })}
                    className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-md text-sm font-semibold text-slate-950 underline decoration-brand-gold decoration-2 underline-offset-4 transition-colors hover:text-brand-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold-dark"
                    aria-label={t('visitProductAria', { name: product.name, domain: product.domain })}
                  >
                    {t('visitProduct')}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                    <span className="sr-only">{t('newTab')}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-title" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Sparkles className="h-7 w-7 text-brand-gold-dark" aria-hidden />
              <h2 id="services-title" className="mt-4 font-serif text-3xl font-bold text-slate-950">{t('servicesTitle')}</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">{t('servicesIntro')}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {relatedServices.map((service) => (
                <Link key={service.href} href={service.href} className="group flex min-h-32 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 font-semibold text-slate-900 shadow-sm transition-colors hover:border-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold-dark">
                  {t(`services.${service.key}`)}
                  <ArrowRight className="h-4 w-4 text-brand-gold-dark transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">{t('ctaTitle')}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">{t('ctaDescription')}</p>
          <Link href="/contact" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold">
            {t('ctaLabel')}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  )
}
