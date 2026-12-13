import { assessmentFollowUp, assessmentStartingPoint } from '@/lib/assessment-starting-points'

describe('assessment follow-up routing', () => {
  it('keeps specialized security reviews separate and available only after a security answer', () => {
    for (const key of assessmentFollowUp('security')) {
      expect(assessmentStartingPoint('security', key)).toMatchObject({ key, intent: 'security' })
      expect(assessmentStartingPoint('agentic', key)).toBeNull()
    }
    expect(assessmentStartingPoint('security')).toBeNull()
    expect(assessmentFollowUp('visibility')).toEqual([])
  })

  it.each([
    ['automation-opportunity-review', 'automation'],
    ['digital-product-discovery', 'platform'],
    ['ai-agent-readiness-review', 'ai-support'],
  ])('routes %s to the matching inquiry intent', (key, intent) => {
    expect(assessmentStartingPoint('agentic', key)).toMatchObject({ key, intent })
  })
})
