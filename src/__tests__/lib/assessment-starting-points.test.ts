import { describe, expect, it } from '@jest/globals'
import { assessmentFollowUp, assessmentStartingPoint } from '@/lib/assessment-starting-points'

describe('assessment follow-up routing', () => {
  it('keeps specialized security reviews separate and available only after a security answer', () => {
    for (const key of assessmentFollowUp('security')) {
      expect(assessmentStartingPoint('security', key)).toMatchObject({ key, intent: 'security' })
      expect(assessmentStartingPoint('agentic', key)).toBeNull()
    }
    expect(assessmentStartingPoint('security')).toBeNull()
    expect(assessmentFollowUp('visibility')).toEqual([])
    expect(assessmentFollowUp('security')).toEqual(
      expect.arrayContaining(['bill-c8-readiness', 'security-compliance-readiness']),
    )
    expect(assessmentStartingPoint('security', 'bill-c8-readiness')).toMatchObject({
      href: '/bill-c8-readiness-review',
      intent: 'security',
    })
  })

  it('distinguishes comparing options from verifying one supplier before renewal', () => {
    expect(assessmentFollowUp('technology')).toEqual(['technology-decision-brief', 'critical-technology-supplier-review'])
    expect(assessmentStartingPoint('technology', 'technology-decision-brief')).toMatchObject({ href: '/tools/technology-decision-brief', intent: 'consulting' })
    expect(assessmentStartingPoint('technology', 'critical-technology-supplier-review')).toMatchObject({ intent: 'security' })
    expect(assessmentStartingPoint('security', 'technology-decision-brief')).toBeNull()
  })

  it.each([
    ['automation-opportunity-review', 'automation'],
    ['digital-product-discovery', 'platform'],
    ['ai-agent-readiness-review', 'ai-support'],
  ])('routes %s to the matching inquiry intent', (key, intent) => {
    expect(assessmentStartingPoint('agentic', key)).toMatchObject({ key, intent })
  })
})
