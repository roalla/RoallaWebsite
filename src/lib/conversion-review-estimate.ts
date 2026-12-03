import { applyEstimateTax } from '@/lib/estimate-regions'
import { WEBSITE_ESTIMATE_PRICES } from '@/lib/website-estimate'

export const CONVERSION_REVIEW_PRICES = {
  foundation: 1500,
  crmFoundation: 2200,
  campaignPilot: 1600,
  referralDiscountRate: WEBSITE_ESTIMATE_PRICES.referralDiscountRate,
} as const

export type ConversionReviewSelection = {
  crmFoundation: boolean
  campaignPilot: boolean
  referralDiscount: boolean
  regionId?: string | null
}

export function calculateConversionReviewEstimate(selection: ConversionReviewSelection) {
  const { foundation, referralDiscountRate } = CONVERSION_REVIEW_PRICES
  const crmFoundation = selection.crmFoundation ? CONVERSION_REVIEW_PRICES.crmFoundation : 0
  const campaignPilot = selection.campaignPilot ? CONVERSION_REVIEW_PRICES.campaignPilot : 0
  const referralDiscount = selection.referralDiscount ? foundation * referralDiscountRate : 0
  const professionalServices = foundation + crmFoundation + campaignPilot
  const firstYearBeforeTax = professionalServices - referralDiscount
  return {
    core: foundation, crmFoundation, campaignPilot, referralDiscount, professionalServices,
    firstYearBeforeTax, ...applyEstimateTax(firstYearBeforeTax, selection.regionId),
  }
}

export const conversionReviewScope = {
  en: {
    foundation: 'Conversion Review foundation',
    included: [
      { title: 'Current journey and contact-source map', what: 'Where inquiries enter and where they stall.', why: 'Shows the first leak to fix.' },
      { title: 'CRM and pipeline recommendation', what: 'Practical fields, stages, ownership, and next actions.', why: 'Clarifies ownership before buying more tools.' },
      { title: 'Follow-up and campaign pilot plan', what: 'A small permission-based sequence.', why: 'Gives you a first measurable action, not a deck.' },
      { title: 'Measurement plan for response and conversion', what: 'Response, meetings, pipeline, and source quality.', why: 'Proves whether the pilot worked.' },
    ],
    crmFoundation: 'CRM foundation',
    campaignPilot: 'Campaign pilot',
  },
  fr: {
    foundation: 'Analyse de conversion de base',
    included: [
      { title: 'Carte du parcours actuel et des sources de contact', what: 'Les points d’entrée des demandes et les étapes où elles bloquent.', why: 'Indique la première perte à corriger.' },
      { title: 'Recommandations pour le CRM et le pipeline', what: 'Les champs, les étapes, les responsables et les prochaines actions.', why: 'Clarifie les responsabilités avant l’achat de nouveaux outils.' },
      { title: 'Plan de suivi et de campagne pilote', what: 'Une courte séquence destinée aux contacts qui y ont consenti.', why: 'Donne une première action mesurable plutôt qu’une présentation.' },
      { title: 'Plan de mesure des réponses et des conversions', what: 'Les réponses, les rencontres, le pipeline et la qualité des sources.', why: 'Permet de vérifier si le projet pilote a fonctionné.' },
    ],
    crmFoundation: 'Mise en place du CRM',
    campaignPilot: 'Campagne pilote',
  },
} as const

export function conversionReviewScopeLines(
  locale: 'en' | 'fr',
  selection: Pick<ConversionReviewSelection, 'crmFoundation' | 'campaignPilot'>,
) {
  const scope = conversionReviewScope[locale]
  return [
    scope.foundation, ...scope.included.map(item => item.title),
    ...(selection.crmFoundation ? [scope.crmFoundation] : []),
    ...(selection.campaignPilot ? [scope.campaignPilot] : []),
  ]
}
