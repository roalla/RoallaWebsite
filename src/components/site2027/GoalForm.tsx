'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { usePathname, useRouter } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { OUTCOME_KEYS, OUTCOME_SOLUTION, getCopy, getOutcome, type Lang, type OutcomeKey } from '@/lib/site-2027'

type GoalKey = OutcomeKey | 'unsure'

export default function GoalForm({ lang, defaultGoal = '', source }: { lang: Lang; defaultGoal?: GoalKey | ''; source: string }) {
  const t = getCopy(lang).cta
  const router = useRouter()
  const pathname = usePathname()
  const [goal, setGoal] = useState<GoalKey | ''>(defaultGoal)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim()
    const outcome = goal && goal !== 'unsure' ? goal : null
    trackAnalyticsEvent('goal_form_submit', { goal: goal || 'unsure', source })
    router.push({
      pathname: '/contact',
      query: {
        intent: 'unsure',
        quick: 'outcome',
        conversion_source: source,
        from_page: pathname,
        email,
        ...(outcome ? { goal: getOutcome(lang, outcome).title, outcome: OUTCOME_SOLUTION[outcome] } : {}),
      },
    })
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-8 grid max-w-3xl gap-3 rounded-3xl bg-white/[0.06] p-3 text-left ring-1 ring-white/15 sm:grid-cols-[1.2fr_1fr_auto] sm:rounded-full"
    >
      <label className="sr-only" htmlFor="goal-select">
        {t.goalLabel}
      </label>
      <select
        id="goal-select"
        required
        value={goal}
        onChange={(e) => setGoal(e.target.value as GoalKey)}
        className="h-12 rounded-full bg-white px-5 text-sm font-medium text-ink-900 outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
      >
        <option value="" disabled>
          {t.goalPlaceholder}
        </option>
        {OUTCOME_KEYS.map((key) => (
          <option key={key} value={key}>
            {getOutcome(lang, key).title}
          </option>
        ))}
        <option value="unsure">{t.unsure}</option>
      </select>
      <label className="sr-only" htmlFor="goal-email">
        {t.emailLabel}
      </label>
      <input
        id="goal-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={t.emailPlaceholder}
        className="h-12 rounded-full bg-white px-5 text-sm text-ink-900 outline-none placeholder:text-ink-900/50 focus-visible:ring-2 focus-visible:ring-brand-400"
      />
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 text-sm font-semibold text-ink-950 transition hover:bg-gold-400"
      >
        {t.button} <ArrowRight className="size-4" aria-hidden />
      </button>
    </form>
  )
}
