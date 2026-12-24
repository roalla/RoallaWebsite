'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { OutcomeGroupId } from '@/lib/solution-outcome-pages'
import OutcomeGroupPanel from '@/components/solutions/OutcomeGroupPanel'
import AutomationAiNeedExtras from '@/components/solutions/AutomationAiNeedExtras'
import { ConversionEntryLink } from '@/components/conversion/ConversionReviewLinks'

const TAB_LABELS: Partial<Record<OutcomeGroupId, { en: string; fr: string }>> = {
  'automation-ai': { en: 'Automate work', fr: 'Automatiser le travail' },
  'experience-products': { en: 'Customer and team experiences', fr: 'Expériences clients et équipes' },
}

/** Situation picker with the website check, quote estimators and evidence tools for one outcome group. */
export default function OutcomeToolkit({
  groupId,
  locale,
  fromPage,
}: {
  groupId: OutcomeGroupId
  locale: 'en' | 'fr'
  fromPage: string
}) {
  return (
    <>
      <OutcomeGroupPanel groupId={groupId} locale={locale} embedded expandCommitment={groupId !== 'automation-ai'} />
      {groupId === 'automation-ai' && (
        <details className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <summary className="cursor-pointer font-bold text-slate-950">
            {locale === 'fr' ? 'Votre flux de travail a-t-il besoin d’IA?' : 'Would AI help with this workflow?'}
          </summary>
          <AutomationAiNeedExtras locale={locale} />
        </details>
      )}
      {groupId === 'growth-visibility' && (
        <div className="mt-6 rounded-2xl border border-brand-500/25 bg-brand-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-950 sm:text-2xl">
              {locale === 'fr' ? 'Vous recevez déjà des demandes?' : 'Already getting inquiries?'}
            </h3>
            <p className="mt-2 max-w-xl text-slate-700">
              {locale === 'fr'
                ? 'Repérez où le suivi se perd et transformez plus de demandes en rendez-vous.'
                : 'Find where follow-up breaks down and turn more inquiries into booked conversations.'}
            </p>
          </div>
          <div className="mt-4 flex shrink-0 flex-col gap-2 sm:mt-0 sm:items-end">
            <Link
              href={{
                pathname: '/conversion-review-estimate',
                query: { entry: 'growth-pathway', from_page: fromPage },
              }}
              className="inline-flex min-h-11 items-center rounded-full bg-ink-950 px-5 py-2 text-sm font-semibold text-white hover:bg-ink-800 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              {locale === 'fr' ? 'Estimer une revue de conversion' : 'Estimate a Conversion Review'}
            </Link>
            <ConversionEntryLink entry="growth-pathway" className="inline-flex min-h-11 items-center rounded-full border border-ink-950/20 bg-white px-5 py-2 text-sm font-semibold text-ink-950 hover:bg-brand-50 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">
              {locale === 'fr' ? 'Explorer les systèmes de conversion' : 'Explore Customer Conversion Systems'}
            </ConversionEntryLink>
          </div>
        </div>
      )}
      {(groupId === 'growth-visibility' || groupId === 'experience-products' || groupId === 'automation-ai') && (
        <Link href="/services/digital" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-700 underline underline-offset-4">
          {locale === 'fr' ? 'Explorer les services numériques' : 'Explore digital services'}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </>
  )
}

/** All toolkits for an outcome; several groups are shown as tabs. */
export function OutcomeTools({
  groups,
  locale,
  fromPage,
}: {
  groups: readonly OutcomeGroupId[]
  locale: 'en' | 'fr'
  fromPage: string
}) {
  const baseId = useId()
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  if (groups.length < 2) {
    return (
      <>
        {groups.map((groupId) => (
          <div key={groupId} className="mt-8">
            <OutcomeToolkit groupId={groupId} locale={locale} fromPage={fromPage} />
          </div>
        ))}
      </>
    )
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = groups.length - 1
    let next = active
    if (event.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (event.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    else return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label={locale === 'fr' ? 'Choisir un type de besoin' : 'Choose a type of need'}
        className="inline-flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm"
      >
        {groups.map((groupId, index) => {
          const selected = index === active
          const label = TAB_LABELS[groupId]?.[locale] ?? groupId
          return (
            <button
              key={groupId}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              id={`${baseId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={
                selected
                  ? 'min-h-11 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white'
                  : 'min-h-11 rounded-full px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100'
              }
            >
              {label}
            </button>
          )
        })}
      </div>
      {groups.map((groupId, index) => (
        <div
          key={groupId}
          id={`${baseId}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${index}`}
          hidden={index !== active}
          className="mt-6"
        >
          <OutcomeToolkit groupId={groupId} locale={locale} fromPage={fromPage} />
        </div>
      ))}
    </div>
  )
}
