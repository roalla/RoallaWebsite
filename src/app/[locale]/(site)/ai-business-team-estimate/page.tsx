import type { Metadata } from 'next'
import AiBusinessTeamEstimateBuilder from '@/components/AiBusinessTeamEstimateBuilder'
import JsonLd from '@/components/JsonLd'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = { params: Promise<{ locale: string }> }

const path = '/ai-business-team-estimate'

function pageCopy(locale: string) {
  return locale === 'fr'
    ? {
        title: 'Estimateur ROALLA AI Business Team | ROALLA',
        name: 'Estimateur AI Business Team',
        description: 'Estimez la configuration de quatre assistants IA et l’accompagnement horaire, trimestriel ou mensuel facultatif.',
        home: 'Accueil',
        service: 'AI Business Team',
      }
    : {
        title: 'AI Business Team Estimator | ROALLA',
        name: 'AI Business Team Estimator',
        description: 'Estimate the setup of four AI assistants and optional hourly, quarterly or monthly assistance.',
        home: 'Home',
        service: 'AI Business Team',
      }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const copy = pageCopy(locale)
  return buildPageMetadata({ locale, path, title: copy.title, description: copy.description })
}

export default async function AiBusinessTeamEstimatePage({ params }: Props) {
  const { locale } = await params
  const copy = pageCopy(locale)

  return (
    <div className="page-shell">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: copy.home, path: '' },
            { name: copy.service, path: '/services/ai-business-team' },
            { name: copy.name },
          ]),
          webPageJsonLd(locale, path, copy.name, copy.description),
        ]}
      />
      <div className="container mx-auto px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <AiBusinessTeamEstimateBuilder />
        </div>
      </div>
    </div>
  )
}
