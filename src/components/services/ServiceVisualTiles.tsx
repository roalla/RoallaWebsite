import type { ReactNode } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'

export function ServiceDetails({ title, children, className = '', id }: {
  title: string
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <details id={id} className={`group rounded-xl border border-slate-200 bg-white ${className}`}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 font-semibold text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-primary-dark group-open:rotate-180 motion-safe:transition-transform" />
      </summary>
      <div className="border-t border-slate-100 p-4 sm:p-6">{children}</div>
    </details>
  )
}

export default function ServiceVisualTiles({ tiles }: {
  tiles: readonly { title: string; summary: string; image: string; children: ReactNode }[]
}) {
  return (
    <div className="grid items-start gap-3 md:grid-cols-3 md:gap-5">
      {tiles.map(({ title, summary, image, children }, index) => (
        <Reveal key={title} as="article" delayMs={index * 55}>
          <details name="service-outcomes" className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <summary className="grid min-h-24 cursor-pointer list-none grid-cols-[5rem_minmax(0,1fr)_1.25rem] items-center gap-3 pr-3 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-primary md:gap-y-0 [&::-webkit-details-marker]:hidden">
              <span className="relative h-full min-h-24 overflow-hidden md:col-span-3 md:aspect-[16/8] md:w-[calc(100%+0.75rem)]">
                <Image src={image} alt="" fill unoptimized sizes="(min-width: 768px) 33vw, 80px" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 motion-safe:group-open:scale-105" />
              </span>
              <span className="py-3 md:col-span-2 md:px-4 md:py-4">
                <span className="block font-serif text-base font-bold text-slate-950 md:text-lg">{title}</span>
                <span className="mt-1 block text-sm leading-5 text-slate-700">{summary}</span>
              </span>
              <ChevronDown aria-hidden className="h-5 w-5 text-primary-dark group-open:rotate-180 motion-safe:transition-transform" />
            </summary>
            <div className="border-t border-slate-100 p-4 text-sm leading-6 text-slate-700">{children}</div>
          </details>
        </Reveal>
      ))}
    </div>
  )
}
