import { classifyGuideQuestion } from '@/lib/ask-roalla'
import {
  emptyGuideContext,
  guideResponse,
  matchGuideTurn,
} from '@/lib/ask-roalla-knowledge'
import { compileGuidePhrases, textMatchesPhrases } from '@/lib/ask-roalla-phrases'
import { seedAskRoallaPublished } from '@/lib/ask-roalla-seed'
import { canPublishAskRoallaSource } from '@/lib/ask-roalla-types'

describe('ask-roalla phrase matching', () => {
  it('compiles phrases into a matcher', () => {
    const matcher = compileGuidePhrases(['current phone system', 'ucaas'])
    expect(matcher?.test('we want to keep our current phone system')).toBe(true)
    expect(textMatchesPhrases('How does UCaaS work?', ['ucaas', 'voice services'])).toBe(true)
  })

  it('matches voice and UCaaS to the communications source', () => {
    const turn = matchGuideTurn('How do voice services relate to UCaaS?', emptyGuideContext)
    expect(turn.source).toBe('voiceUcaas')
    expect(turn.route).toBe('calls')
    const response = guideResponse(turn.source, turn.route === 'clarify-calls' ? null : turn.route, 'en')
    expect(response?.sourceLabel).toMatch(/Voice services and UCaaS/i)
  })

  it('keeps existing phone-system matching', () => {
    const turn = matchGuideTurn('We want to keep our current phone system', emptyGuideContext)
    expect(turn.source).toBe('existingPhones')
  })

  it('keeps compensation matching in French', () => {
    const turn = matchGuideTurn('Comment ROALLA est-elle rémunérée?', emptyGuideContext)
    expect(turn.source).toBe('compensation')
  })

  it('classifies missed calls for clarification', () => {
    expect(classifyGuideQuestion('We miss calls while at job sites')).toBe('clarify-calls')
  })

  it('classifies voice toward calls via route phrases', () => {
    expect(classifyGuideQuestion('We need better voice for the office', seedAskRoallaPublished.routePhrases)).toBe('calls')
  })

  it('blocks incomplete bilingual publish', () => {
    expect(canPublishAskRoallaSource({
      titleEn: 'Title',
      titleFr: '',
      answerEn: 'Answer',
      answerFr: 'Réponse',
      phrases: ['voice'],
    })).toMatch(/French titles/i)

    expect(canPublishAskRoallaSource({
      titleEn: 'Title',
      titleFr: 'Titre',
      answerEn: 'Answer',
      answerFr: 'Réponse',
      phrases: [],
    })).toMatch(/phrase/i)

    expect(canPublishAskRoallaSource({
      titleEn: 'Title',
      titleFr: 'Titre',
      answerEn: 'Answer',
      answerFr: 'Réponse',
      phrases: ['voice'],
    })).toBeNull()
  })
})
