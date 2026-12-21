import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import PartnersGroupFilter from '@/components/partners/PartnersGroupFilter'
import { partnerGroups } from '@/lib/partners-simple-content'
import { ecosystemCtas, ecosystemLogos } from '@/lib/technologyEcosystem'

type Props = {
  groupTitles: Record<string, string>
  filterLabel: string
  filterAll: string
}

export default async function PartnersGroupedList({ groupTitles, filterLabel, filterAll }: Props) {
  const t = await getTranslations('home.technologyEcosystem')

  const groups = partnerGroups.map((group) => ({
    id: group.id,
    label: groupTitles[group.id],
    count: group.keys.length,
    content: (
      <section aria-labelledby={`partners-group-${group.id}`}>
        <h3 id={`partners-group-${group.id}`} className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
          {groupTitles[group.id]}
        </h3>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {group.keys.map((key) => {
            const logo = ecosystemLogos[key]
            const cta = ecosystemCtas[key]
            return (
              <li key={key} id={key} className="flex scroll-mt-28 flex-col rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex h-12 items-center">
                  {logo ? (
                    <Image src={logo.src} alt="" width={logo.width} height={logo.height} className={logo.className} unoptimized />
                  ) : (
                    <span className="text-lg font-extrabold tracking-tight text-slate-900">{t(`${key}.wordmark`)}</span>
                  )}
                </div>
                <p className="mt-3 font-serif text-lg font-bold text-slate-950">{t(`${key}.name`)}</p>
                <p className="mt-1 flex-1 text-sm leading-6 text-slate-600">{t(`${key}.need`)}</p>
                {cta?.type === 'external' ? (
                  <a
                    href={cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-dark hover:underline"
                  >
                    {t(`${key}.cta`)}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                ) : null}
              </li>
            )
          })}
        </ul>
      </section>
    ),
  }))

  return <PartnersGroupFilter label={filterLabel} allLabel={filterAll} groups={groups} />
}
