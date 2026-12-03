import { getTechnologyAdvisoryCopy } from '@/lib/technology-advisory-content'

describe('technology advisory content', () => {
  it.each(['en', 'fr'] as const)('exposes conversion copy for %s', (locale) => {
    const copy = getTechnologyAdvisoryCopy(locale)
    expect(copy.hero.primary).toBeTruthy()
    expect(copy.hero.primary).toBe(locale === 'fr' ? 'Choisir votre parcours' : 'Choose your path')
    expect(copy.trust.partnersCta).toBeTruthy()
    expect(copy.journeys.selectHint).toBeTruthy()
    expect(copy.journeys.selectedLabel).toBeTruthy()
    expect(copy.journeys.advisorNeeds[0].id).toBe('growth')
    expect(copy.journeys.categories[0].id).toBe('cloud-infrastructure')
    expect(copy.finalCta.primary).toBeTruthy()
    expect(copy.finalCta.secondary).toBeTruthy()
    expect(copy.finalCta.clarity).toMatch(/20.+30/)
    expect(copy.journeys.communicationsLink).toBeTruthy()
  })
})
