import {
  bandFromScore,
  buildBillC8RelevanceResult,
  scoreBillC8Relevance,
  type BillC8RelevanceInput,
} from '@/lib/bill-c8-relevance'

const base: BillC8RelevanceInput = {
  vitalSectorCustomer: 'no',
  criticalSupplier: 'no',
  opsTouchpoint: 'no',
  questionnaires: 'no',
  pressureNow: 'no',
  ownershipClear: 'yes',
}

describe('bill-c8 relevance helper', () => {
  it('scores low when exposure and pressure are absent', () => {
    expect(scoreBillC8Relevance(base)).toBe(0)
    expect(bandFromScore(0)).toBe('low')
    const result = buildBillC8RelevanceResult(base, 'en')
    expect(result.band).toBe('low')
    expect(result.offer).toBeNull()
    expect(result.primaryHref).toBe('/services/security-risk-compliance')
  })

  it('scores possible for mixed exposure signals', () => {
    const input: BillC8RelevanceInput = {
      ...base,
      vitalSectorCustomer: 'unsure',
      questionnaires: 'yes',
    }
    const score = scoreBillC8Relevance(input)
    expect(score).toBeGreaterThanOrEqual(3)
    expect(score).toBeLessThan(7)
    const result = buildBillC8RelevanceResult(input, 'en')
    expect(result.band).toBe('possible')
    expect(result.offer).toBe('bill-c8-readiness-analysis')
    expect(result.primaryHref).toBe('/bill-c8-readiness-review')
  })

  it('scores high and routes to ROALLA analysis when pressure is clear', () => {
    const input: BillC8RelevanceInput = {
      vitalSectorCustomer: 'yes',
      criticalSupplier: 'yes',
      opsTouchpoint: 'yes',
      questionnaires: 'yes',
      pressureNow: 'yes',
      ownershipClear: 'no',
    }
    expect(scoreBillC8Relevance(input)).toBeGreaterThanOrEqual(7)
    const en = buildBillC8RelevanceResult(input, 'en')
    const fr = buildBillC8RelevanceResult(input, 'fr')
    expect(en.band).toBe('high')
    expect(en.offer).toBe('bill-c8-readiness-analysis')
    expect(en.primaryHref).toBe('/bill-c8-readiness-review')
    expect(en.secondaryHref).toBe('/contact')
    expect(fr.band).toBe('high')
    expect(fr.headline.length).toBeGreaterThan(10)
  })
})
