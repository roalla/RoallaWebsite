import { Plus } from 'lucide-react'

export default function Faq({ items, title }: { items: readonly { q: string; a: string }[]; title: string }) {
  return (
    <section className="bg-ink-900/[0.03] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <h2 className="text-center text-4xl font-bold sm:text-5xl">{title}</h2>
        <div className="mt-12 divide-y divide-ink-900/10 rounded-3xl bg-white px-6 ring-1 ring-ink-900/5 sm:px-8">
          {items.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="size-5 shrink-0 text-brand-600 transition group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 leading-relaxed text-ink-900/70">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
