'use client'

import { useId, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { aiBusinessTeamContent } from '@/lib/ai-business-team-content'

export default function AiBusinessTeamExamples({ locale }: { locale: 'en' | 'fr' }) {
  const copy = aiBusinessTeamContent[locale]
  const [active, setActive] = useState(0)
  const baseId = useId()
  const example = copy.examples[active]

  return (
    <section aria-labelledby={`${baseId}-heading`} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 id={`${baseId}-heading`} className="font-serif text-xl font-bold text-slate-950 sm:text-2xl">{copy.exampleTitle}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{copy.exampleIntro}</p>

      <div
        role="tablist"
        aria-label={copy.exampleTitle}
        className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {copy.examples.map((item, index) => (
          <button
            key={item.tab}
            id={`${baseId}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`${baseId}-panel`}
            onClick={() => setActive(index)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition ${
              active === index
                ? 'bg-primary-dark text-white shadow-sm'
                : 'border border-slate-300 bg-white text-slate-800 hover:border-primary'
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="mt-4">
        <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-800">
          <span className="font-semibold">{copy.exampleRequestLabel}:</span> “{example.request}”
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <figure className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <figcaption className="text-xs font-bold uppercase tracking-wide text-slate-600">{copy.exampleGenericLabel}</figcaption>
            <p className="mt-2 text-sm leading-6 text-slate-700">{example.generic}</p>
          </figure>
          <figure className="rounded-xl border border-primary/40 bg-cyan-50 p-4">
            <figcaption className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary-dark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {copy.exampleConfiguredLabel} · {example.tab}
            </figcaption>
            <p className="mt-2 text-sm leading-6 text-slate-900">{example.configured}</p>
          </figure>
        </div>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">{copy.exampleNote}</p>
    </section>
  )
}
