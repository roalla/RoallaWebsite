import { getCopy, type Lang, type OutcomeKey } from '@/lib/site-2027'
import GoalForm from './GoalForm'

export default function CtaBand({
  lang,
  title,
  body,
  defaultGoal,
  source,
}: {
  lang: Lang
  title?: string
  body?: string
  defaultGoal?: OutcomeKey
  source: string
}) {
  const t = getCopy(lang).cta
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 lg:px-8">
      <div
        data-header-tone="dark"
        className="bg-aurora relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-16 text-center text-white sm:px-16"
      >
        <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
        <h2 className="text-4xl font-bold sm:text-5xl">{title ?? t.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{body ?? t.body}</p>
        <GoalForm lang={lang} defaultGoal={defaultGoal} source={source} />
        <p className="mt-4 text-sm text-white/65">{t.note}</p>
      </div>
    </section>
  )
}
