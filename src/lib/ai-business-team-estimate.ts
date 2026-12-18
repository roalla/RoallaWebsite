import { applyEstimateTax } from '@/lib/estimate-regions'

export const AI_BUSINESS_TEAM_PRICES = {
  setup: 2500,
  hourly: 175,
  quarterly: 395,
  monthly: 295,
} as const

export type AiBusinessTeamAssistance = 'none' | 'hourly' | 'quarterly' | 'monthly'

export function calculateAiBusinessTeamEstimate(selection: {
  assistance: AiBusinessTeamAssistance
  quantity: number
  regionId?: string | null
}) {
  const { assistance, quantity, regionId } = selection
  const units = assistance === 'none' ? 0 : Math.max(0, Number.isFinite(quantity) ? quantity : 0)
  const assistanceCost = assistance === 'none' ? 0 : AI_BUSINESS_TEAM_PRICES[assistance] * units
  const subtotal = AI_BUSINESS_TEAM_PRICES.setup + assistanceCost
  const tax = applyEstimateTax(subtotal, regionId)

  return {
    setup: AI_BUSINESS_TEAM_PRICES.setup,
    assistanceCost,
    subtotal,
    ...tax,
    total: tax.firstYearTotal,
  }
}

export function formatAiBusinessTeamPrice(amount: number, locale: string, decimals = 0) {
  const french = locale === 'fr'
  const value = new Intl.NumberFormat(french ? 'fr-CA' : 'en-CA', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount).replace(/[\u00a0\u202f\u2009]/g, ' ')
  return french ? `${value} $ CA` : `$${value} CAD`
}
