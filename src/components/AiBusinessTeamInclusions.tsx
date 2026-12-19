import { Bot, CheckCircle2, ChevronDown, FileCheck2, Gauge, GraduationCap, LifeBuoy, Rocket, ShieldCheck, Sparkles, TrendingUp, UserCheck, Users, Workflow, XCircle } from 'lucide-react'
import { aiBusinessTeamContent } from '@/lib/ai-business-team-content'

const ICONS = [UserCheck, Bot, Workflow, GraduationCap, FileCheck2, LifeBuoy]
const PLAIN_ICONS = [Bot, Workflow, ShieldCheck]

type Locale = 'en' | 'fr'

const OUTCOME_ICONS = [Gauge, TrendingUp, Users]

export function AiBusinessTeamOutcomes({ locale }: { locale: Locale }) {
  const copy = aiBusinessTeamContent[locale]
  return (
    <section aria-labelledby="ai-team-outcomes-heading" className="space-y-6">
      <div>
        <h2 id="ai-team-outcomes-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.outcomesTitle}</h2>
        <p className="mt-2 leading-7 text-slate-700">{copy.outcomesIntro}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {copy.outcomes.map((outcome, index) => {
          const Icon = OUTCOME_ICONS[index] ?? Sparkles
          return (
            <article key={outcome.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-dark"><Icon className="h-5 w-5" aria-hidden /></span>
              <h3 className="mt-3 font-serif text-xl font-bold text-slate-950">{outcome.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{outcome.body}</p>
              <ul className="mt-3 space-y-2">
                {outcome.points.map(point => (
                  <li key={point} className="flex gap-2 text-sm leading-6 text-slate-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark" aria-hidden />{point}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
      <div className="rounded-2xl bg-slate-950 p-5 text-white sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gold text-slate-950"><Rocket className="h-5 w-5" aria-hidden /></span>
          <h3 className="font-serif text-xl font-bold sm:text-2xl">{copy.startupTitle}</h3>
        </div>
        <p className="mt-3 leading-7 text-slate-200">{copy.startupIntro}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {copy.startupRoles.map(item => (
            <li key={item.assistant} className="rounded-xl border border-white/15 bg-white/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-gold">{item.assistant}</p>
              <p className="mt-1 font-semibold text-white">{item.role}</p>
              <p className="mt-1 text-sm leading-6 text-slate-200">{item.helps}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-slate-300">{copy.startupNote}</p>
      </div>
    </section>
  )
}

export function AiBusinessTeamPlainWords({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const copy = aiBusinessTeamContent[locale]
  const labels = copy.workflowLabels
  return (
    <section aria-labelledby="ai-team-plain-heading">
      <h2 id="ai-team-plain-heading" className={`font-serif font-bold text-slate-950 ${compact ? 'text-xl' : 'text-3xl'}`}>{copy.plainWordsTitle}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{copy.plainWordsIntro}</p>
      <div className={`mt-4 grid gap-3 ${compact ? '' : 'md:grid-cols-3'}`}>
        {copy.plainWords.map((item, index) => {
          const Icon = PLAIN_ICONS[index] ?? Sparkles
          return (
            <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-dark"><Icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="font-semibold text-slate-950">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">{item.body}</p>
              <p className="mt-3 rounded-lg border-l-4 border-brand-gold bg-amber-50/60 px-3 py-2 text-sm leading-6 text-slate-800">{item.example}</p>
            </article>
          )
        })}
      </div>
      {compact ? null : (
        <div className="mt-6">
          <h3 className="font-serif text-xl font-bold text-slate-950">{copy.workflowRowsTitle}</h3>
          <ul className="mt-3 grid gap-3">
            {copy.workflowRows.map(row => (
              <li key={row.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{row.name}</p>
                <dl className="mt-2 grid gap-2 text-sm leading-6 text-slate-700 sm:grid-cols-3">
                  <div><dt className="text-xs font-bold uppercase tracking-wide text-primary-dark">{labels.input}</dt><dd>{row.input}</dd></div>
                  <div><dt className="text-xs font-bold uppercase tracking-wide text-primary-dark">{labels.output}</dt><dd>{row.output}</dd></div>
                  <div><dt className="text-xs font-bold uppercase tracking-wide text-primary-dark">{labels.check}</dt><dd>{row.check}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export function AiBusinessTeamNextSteps({ locale }: { locale: Locale }) {
  const copy = aiBusinessTeamContent[locale]
  return (
    <section aria-labelledby="ai-team-next-heading">
      <h2 id="ai-team-next-heading" className="font-serif text-2xl font-bold text-slate-950 sm:text-3xl">{copy.nextStepsTitle}</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {copy.nextSteps.map((step, index) => (
          <li key={step.title} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-dark text-sm font-bold text-white">{index + 1}</span>
            <div className="min-w-0">
              <p className="font-semibold text-slate-950">{step.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function AiBusinessTeamInclusions({ locale, columns = 1 }: { locale: Locale; columns?: 1 | 2 }) {
  const copy = aiBusinessTeamContent[locale]
  const labels = copy.setupDetailLabels
  return (
    <div>
      <p className="text-sm leading-6 text-slate-600">{copy.setupDetailsHint}</p>
      <ul className={`mt-3 grid gap-3 ${columns === 2 ? 'md:grid-cols-2 md:items-start' : ''}`}>
        {copy.setupIncludes.map((item, index) => {
          const Icon = ICONS[index] ?? Sparkles
          const detail = copy.setupDetails[index]
          return (
            <li key={item}>
              <details className="group rounded-xl border border-slate-200 bg-white open:border-primary/40 open:shadow-sm">
                <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-dark">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">{item}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                {detail ? (
                  <div className="space-y-3 border-t border-slate-100 px-4 pb-4 pt-3 text-sm leading-6 text-slate-700">
                    <p>{detail.summary}</p>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wide text-primary-dark">{labels.receive}</dt>
                        <dd>{detail.receive}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wide text-primary-dark">{labels.provide}</dt>
                        <dd>{detail.provide}</dd>
                      </div>
                    </dl>
                    <figure className="rounded-lg border-l-4 border-brand-gold bg-amber-50/60 px-3 py-2">
                      <figcaption className="text-xs font-bold uppercase tracking-wide text-slate-700">{labels.sample}</figcaption>
                      <p className="mt-1 text-slate-800">{detail.sample}</p>
                    </figure>
                  </div>
                ) : null}
              </details>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function AiBusinessTeamTimeline({ locale }: { locale: Locale }) {
  const copy = aiBusinessTeamContent[locale]
  return (
    <section aria-labelledby="ai-team-timeline-heading" className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 id="ai-team-timeline-heading" className="font-serif text-xl font-bold text-slate-950 sm:text-2xl">{copy.timelineTitle}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{copy.timelineIntro}</p>
      <ol className="mt-5 space-y-0">
        {copy.timeline.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
            {index < copy.timeline.length - 1 ? (
              <span className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-primary/30" aria-hidden />
            ) : null}
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-dark text-sm font-bold text-white">
              {index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide text-primary-dark">{step.when}</p>
              <p className="mt-0.5 font-semibold text-slate-950">{step.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function AiBusinessTeamFit({ locale }: { locale: Locale }) {
  const copy = aiBusinessTeamContent[locale]
  return (
    <section aria-labelledby="ai-team-fit-heading">
      <h2 id="ai-team-fit-heading" className="font-serif text-xl font-bold text-slate-950 sm:text-2xl">{copy.fitTitle}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="font-semibold text-emerald-950">{copy.fitGoodTitle}</p>
          <ul className="mt-3 space-y-2">
            {copy.fitGood.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-6 text-slate-800">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden />{item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="font-semibold text-slate-950">{copy.fitNotTitle}</p>
          <ul className="mt-3 space-y-2">
            {copy.fitNot.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-6 text-slate-800">
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden />{item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

