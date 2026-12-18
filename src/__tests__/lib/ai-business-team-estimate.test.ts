import { describe, expect, it } from '@jest/globals'
import { calculateAiBusinessTeamEstimate } from '@/lib/ai-business-team-estimate'
import { assembleEngagementFromContactHandoff, buildPlanningReportEmailSubject } from '@/lib/consultation-engagement'

describe('AI Business Team estimate', () => {
  it('includes setup and Ontario tax when no optional assistance is selected', () => {
    const result = calculateAiBusinessTeamEstimate({ assistance: 'none', quantity: 12, regionId: 'CA-ON' })
    expect(result.assistanceCost).toBe(0)
    expect(result.subtotal).toBe(2500)
    expect(result.taxTotal).toBeCloseTo(325)
    expect(result.total).toBeCloseTo(2825)
  })

  it.each([
    ['hourly', 2.5, 437.5],
    ['quarterly', 4, 1580],
    ['monthly', 12, 3540],
  ] as const)('prices %s assistance for the selected quantity', (assistance, quantity, cost) => {
    const result = calculateAiBusinessTeamEstimate({ assistance, quantity, regionId: 'CA-ON' })
    expect(result.assistanceCost).toBe(cost)
    expect(result.subtotal).toBe(2500 + cost)
    expect(result.total).toBeCloseTo((2500 + cost) * 1.13)
  })

  it('handles missing region and invalid quantity', () => {
    const result = calculateAiBusinessTeamEstimate({ assistance: 'hourly', quantity: -1 })
    expect(result.assistanceCost).toBe(0)
    expect(result.taxReady).toBe(false)
    expect(result.total).toBe(2500)
  })

  it('passes the estimate as an AI Business Team planning report', () => {
    const engagement = assembleEngagementFromContactHandoff({
      estimateTotal: '$3,158.35 CAD',
      estimateSummary: 'Setup and one month of assistance',
      estimateTool: 'ai-business-team',
      fromPage: '/ai-business-team-estimate',
      estimateRegion: 'CA-ON',
    })
    expect(engagement?.kind).toBe('ai-business-team-estimate')
    expect(engagement?.estimate.summary).toContain('one month')
    expect(buildPlanningReportEmailSubject('Example', engagement!)).toContain('AI Business Team estimate')
  })
})
