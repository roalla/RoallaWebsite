import { describe, expect, it } from '@jest/globals'
import {
  calculateConversionReviewEstimate,
  CONVERSION_REVIEW_PRICES,
  conversionReviewScopeLines,
} from '@/lib/conversion-review-estimate'

const ontario = { regionId: 'CA-ON' as const }

describe('conversion review estimate', () => {
  it('keeps the estimate before tax when the region is unknown', () => {
    expect(calculateConversionReviewEstimate({ crmFoundation: false, campaignPilot: false, referralDiscount: false }))
      .toMatchObject({ taxReady: false, taxTotal: 0, firstYearTotal: 1500 })
  })

  it('keeps unselected add-ons out of French contact summaries', () => {
    const base = conversionReviewScopeLines('fr', { crmFoundation: false, campaignPilot: false })
    expect(base).toHaveLength(5)
    expect(conversionReviewScopeLines('fr', { crmFoundation: false, campaignPilot: true }))
      .toEqual([...base, 'Campagne pilote'])
    expect(conversionReviewScopeLines('fr', { crmFoundation: true, campaignPilot: false }))
      .toEqual([...base, 'Mise en place du CRM'])
  })

  it('prices the required foundation at standard pricing', () => {
    const result = calculateConversionReviewEstimate({
      crmFoundation: false,
      campaignPilot: false,
      referralDiscount: false,
      ...ontario,
    })

    expect(CONVERSION_REVIEW_PRICES.foundation).toBe(1500)
    expect(result.core).toBe(1500)
    expect(result.firstYearBeforeTax).toBe(1500)
    expect(result.taxTotal).toBeCloseTo(195)
    expect(result.firstYearTotal).toBeCloseTo(1695)
  })

  it('adds optional CRM and campaign pilot after the review', () => {
    const result = calculateConversionReviewEstimate({
      crmFoundation: true,
      campaignPilot: true,
      referralDiscount: false,
      ...ontario,
    })

    expect(result.crmFoundation).toBe(2200)
    expect(result.campaignPilot).toBe(1600)
    expect(result.firstYearBeforeTax).toBe(5300)
  })

  it('applies the 30 percent referral discount only to the foundation', () => {
    const result = calculateConversionReviewEstimate({
      crmFoundation: true,
      campaignPilot: true,
      referralDiscount: true,
      ...ontario,
    })

    expect(result.referralDiscount).toBe(450)
    expect(result.firstYearBeforeTax).toBe(4850)
    expect(result.firstYearTotal).toBeCloseTo(5480.5)
  })

  it('lists the four included deliverables for foundation-only summaries', () => {
    const lines = conversionReviewScopeLines('en', {
      crmFoundation: false,
      campaignPilot: false,
    })

    expect(lines).toEqual([
      'Conversion Review foundation',
      'Current journey and contact-source map',
      'CRM and pipeline recommendation',
      'Follow-up and campaign pilot plan',
      'Measurement plan for response and conversion',
    ])
  })

  it('appends selected optional add-ons to the scope summary', () => {
    const lines = conversionReviewScopeLines('en', {
      crmFoundation: true,
      campaignPilot: true,
    })

    expect(lines).toContain('CRM foundation')
    expect(lines).toContain('Campaign pilot')
  })
})
