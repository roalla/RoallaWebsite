import type { Metadata } from 'next'
import ConversionReviewEstimateBuilder from '@/components/ConversionReviewEstimateBuilder'
import { buildPageMetadata } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const fr = locale === 'fr'
  return buildPageMetadata({
    locale, path: '/conversion-review-estimate',
    title: fr ? 'Estimation de l’analyse de conversion | ROALLA' : 'Conversion Review Estimator | ROALLA',
    description: fr
      ? 'Estimez votre analyse du parcours des demandes, du CRM, du suivi et de la conversion, avec mise en œuvre facultative.'
      : 'Estimate a review of your inquiry journey, CRM, follow-up, and conversion measures, with optional implementation.',
  })
}

export default function ConversionReviewEstimatePage() {
  return (
    <div className="page-shell">
      <div className="container mx-auto px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-7xl"><ConversionReviewEstimateBuilder /></div>
      </div>
    </div>
  )
}
