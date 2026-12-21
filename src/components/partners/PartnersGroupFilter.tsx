'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { trackAnalyticsEvent } from '@/lib/analytics'

type Group = { id: string; label: string; count: number; content: ReactNode }

type Props = {
  label: string
  allLabel: string
  groups: Group[]
}

const ALL = 'all'

export default function PartnersGroupFilter({ label, allLabel, groups }: Props) {
  const [active, setActive] = useState(ALL)
  const total = groups.reduce((sum, group) => sum + group.count, 0)
  const pills = [{ id: ALL, label: allLabel, count: total }, ...groups]

  useEffect(() => {
    const showLinkedPartner = () => {
      const target = window.location.hash.slice(1)
      if (!target) return
      setActive(ALL)
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }))
    }
    window.addEventListener('hashchange', showLinkedPartner)
    return () => window.removeEventListener('hashchange', showLinkedPartner)
  }, [])

  const select = (id: string) => {
    setActive(id)
    trackAnalyticsEvent('partners_group_filter', { group: id })
  }

  return (
    <div>
      <div
        role="group"
        aria-label={label}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {pills.map((pill) => {
          const selected = active === pill.id
          return (
            <button
              key={pill.id}
              type="button"
              aria-pressed={selected}
              onClick={() => select(pill.id)}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                selected
                  ? 'border-slate-950 bg-slate-950 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950'
              }`}
            >
              {pill.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${selected ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-600'}`}
                aria-hidden
              >
                {pill.count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-8 space-y-8">
        {groups.map((group) => (
          <div key={group.id} hidden={active !== ALL && active !== group.id}>
            {group.content}
          </div>
        ))}
      </div>
    </div>
  )
}
