'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import Reveal from '@/components/motion/Reveal'
import { trackAnalyticsEvent } from '@/lib/analytics'
import {
  getIndustryHub,
  toIndustryOptImageSrc,
  type IndustryHubIndexCopy,
  type IndustryHubId,
} from '@/lib/industry-hub-content'

const groups: { id: string; en: string; fr: string; industries: IndustryHubId[] }[] = [
  { id: 'professional', en: 'Professional & business services', fr: 'Services professionnels et d’affaires', industries: ['it-msp', 'recruiting-staffing', 'legal', 'accounting-tax', 'insurance-brokerage'] },
  { id: 'operations', en: 'Field service, logistics & industry', fr: 'Services sur le terrain, logistique et industrie', industries: ['trades-field', 'transportation-logistics', 'warehouses', 'manufacturing'] },
  { id: 'care', en: 'Care & community services', fr: 'Soins et services communautaires', industries: ['care-practices', 'veterinary', 'immigration-settlement', 'home-care-seniors', 'municipal-public'] },
  { id: 'commerce', en: 'Retail & property', fr: 'Commerce de détail et immobilier', industries: ['retail', 'real-estate-property'] },
]

const searchable = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function IndustryIndexPage({
  locale,
  copy,
}: {
  locale: string
  copy: IndustryHubIndexCopy
}) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('')
  const french = locale === 'fr'
  const selected = groups.find((item) => item.id === group)
  const terms = searchable(query).trim().split(/\s+/)
  const visible = copy.items.filter((item) =>
    (!selected || selected.industries.includes(item.id)) &&
    terms.every((term) => searchable(`${item.label} ${item.blurb} ${item.id}`).includes(term)),
  )

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="page-shell bg-white">
      <section
        data-header-tone="dark"
        className="relative isolate overflow-hidden bg-slate-950 px-4 pb-8 pt-24 text-white sm:px-6 lg:px-8 lg:pb-14 lg:pt-32"
      >
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-light">
            {locale === 'fr' ? 'Secteurs' : 'Industries'}
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-3xl font-bold text-white sm:text-5xl">{copy.title}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200">
            {french ? 'Trouvez votre secteur pour voir des façons concrètes d’améliorer vos activités.' : 'Find your industry to see practical ways to improve how your team works.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <label className="text-sm font-semibold text-slate-950">
            {french ? 'Rechercher un secteur' : 'Search industries'}
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder={french ? 'Ex. comptabilité ou logistique' : 'Try accounting or logistics'}
              className="mt-1 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base focus-visible:outline-primary" />
          </label>
          <label className="text-sm font-semibold text-slate-950">
            {french ? 'Groupe de secteurs' : 'Industry group'}
            <select value={group} onChange={(event) => setGroup(event.target.value)}
              className="mt-1 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base focus-visible:outline-primary">
              <option value="">{french ? 'Tous les secteurs' : 'All industries'}</option>
              {groups.map((item) => <option key={item.id} value={item.id}>{french ? item.fr : item.en}</option>)}
            </select>
          </label>
        </div>
        <p role="status" className="my-4 text-sm text-slate-700">
          {french ? `${visible.length} résultat${visible.length === 1 ? '' : 's'}` : `${visible.length} result${visible.length === 1 ? '' : 's'}`}
        </p>
        {visible.length === 0 && <button type="button" onClick={() => { setQuery(''); setGroup('') }} className="min-h-11 font-semibold text-primary-dark underline">
          {french ? 'Effacer les filtres' : 'Clear filters'}
        </button>}
        <div className="grid gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {visible.map((item) => {
            const hub = getIndustryHub(locale, item.id)
            if (!hub) return null
            return (
              <Reveal key={item.id} className="h-full">
                <Link
                  href={{ pathname: '/industries/[slug]', params: { slug: item.id } }}
                  onClick={() =>
                    trackAnalyticsEvent('industry_nav_click', {
                      location: 'industries_index',
                      industry: item.id,
                    })
                  }
                  className="group grid h-full min-h-24 grid-cols-[5rem_minmax(0,1fr)] overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-primary/50 focus-visible:outline-primary motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 md:grid-cols-1 md:grid-rows-[auto_1fr]"
                >
                  <span className="relative block min-h-24 overflow-hidden bg-slate-100 md:aspect-[16/8]">
                    <Image
                      src={toIndustryOptImageSrc(hub.image.src)}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
                      sizes="(max-width: 767px) 80px, (max-width: 1024px) 50vw, 33vw"
                    />
                  </span>
                  <span className="flex flex-col justify-center p-3 md:p-4">
                    <span className="flex items-center justify-between gap-2 font-serif text-base font-bold text-slate-950 md:text-xl">
                      {item.label}<ArrowRight className="h-4 w-4 shrink-0 text-primary-dark motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden />
                    </span>
                    <span className="mt-1 text-sm leading-5 text-slate-600">{item.blurb}</span>
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
