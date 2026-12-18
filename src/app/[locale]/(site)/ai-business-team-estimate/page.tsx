import type { Metadata } from 'next'
import AiBusinessTeamEstimateBuilder from '@/components/AiBusinessTeamEstimateBuilder'
import { buildPageMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const french = locale === 'fr'
  return buildPageMetadata({
    locale,
    path: '/ai-business-team-estimate',
    title: french ? 'Estimateur ROALLA AI Business Team | ROALLA' : 'AI Business Team Estimator | ROALLA',
    description: french
      ? 'Estimez la configuration de quatre assistants IA et l’accompagnement horaire, trimestriel ou mensuel facultatif.'
      : 'Estimate the setup of four AI assistants and optional hourly, quarterly or monthly assistance.',
  })
}

export default function AiBusinessTeamEstimatePage() {
  return (
    <div className="page-shell">
      <div className="container mx-auto px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <AiBusinessTeamEstimateBuilder />
        </div>
      </div>
    </div>
  )
}
