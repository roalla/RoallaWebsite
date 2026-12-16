import type { Metadata } from 'next'
import BillC8RelevanceBrief from '@/components/tools/BillC8RelevanceBrief'
import { buildPageMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return buildPageMetadata({
    locale,
    path: '/tools/bill-c8-relevance',
    title:
      locale === 'fr'
        ? 'Pertinence Bill C-8 / LSTPCCI | ROALLA'
        : 'Bill C-8 / CCSPA Relevance Check | ROALLA',
    description:
      locale === 'fr'
        ? 'Six questions pour estimer si le projet de loi C-8 ou la cascade client vous concerne—puis une orientation vers l’analyse ROALLA.'
        : 'Six questions to estimate whether Bill C-8 or customer flow-down reaches you—then a path to ROALLA analysis.',
  })
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  const fr = locale === 'fr'
  return (
    <div className="page-shell">
      <div className="container mx-auto px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <header className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-primary-dark">
            {fr ? 'Outil gratuit' : 'Free planning tool'}
          </p>
          <h1 className="mt-4 text-4xl font-serif font-bold text-slate-950 md:text-5xl">
            {fr
              ? 'Le projet de loi C-8 vous concerne-t-il?'
              : 'Is Bill C-8 relevant to you?'}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-700">
            {fr
              ? 'Six questions sur l’exposition et la pression. Résultat immédiat dans le navigateur—puis orientation vers une analyse ROALLA si la cascade ou les questionnaires sont probables.'
              : 'Six questions on exposure and pressure. Instant on-page result—then a path to ROALLA analysis if flow-down or questionnaires are likely.'}
          </p>
        </header>
        <div className="mx-auto mt-10 max-w-3xl">
          <BillC8RelevanceBrief locale={locale} />
        </div>
      </div>
    </div>
  )
}
