import { classifyGuideQuestion, guideRoutes, type GuideLanguage, type GuideRoute } from './ask-roalla'
import { normalizeGuideText, textMatchesPhrases } from './ask-roalla-phrases'
import { seedAskRoallaPublished, seedAskRoallaSources } from './ask-roalla-seed'
import type {
  AskRoallaHref,
  AskRoallaPublishedKnowledge,
  AskRoallaSourceRecord,
} from './ask-roalla-types'

export type GuideSourceId = string

export type GuideContext = {
  route: GuideRoute | null
  source: GuideSourceId | null
  industry: string | null
  goal: string
  constraint: string
}

export const emptyGuideContext: GuideContext = {
  route: null,
  source: null,
  industry: null,
  goal: '',
  constraint: '',
}

/** Compatibility export for older imports; prefer published knowledge catalogs. */
export const guideSources = Object.fromEntries(
  seedAskRoallaSources.map((source) => [
    source.id,
    {
      href: source.href,
      title: source.title,
      answer: source.answer,
      route: source.route ?? undefined,
      phrases: source.phrases,
    },
  ]),
)

export function knowledgeForGatewayFrom(sources: AskRoallaSourceRecord[]) {
  return sources.map((source) => ({ id: source.id, content: source.answer[0] }))
}

export const knowledgeForGateway = knowledgeForGatewayFrom(
  seedAskRoallaSources.filter((source) => source.status === 'published' && !source.isIndustry),
)

export function isGuideSource(
  value: unknown,
  catalog: AskRoallaSourceRecord[] = seedAskRoallaPublished.sources,
): value is GuideSourceId {
  return typeof value === 'string' && catalog.some((source) => source.id === value)
}

function findSource(catalog: AskRoallaSourceRecord[], id: string | null | undefined) {
  if (!id) return null
  return catalog.find((source) => source.id === id) ?? null
}

export function matchGuideTurn(
  question: string,
  previous: GuideContext,
  knowledge: AskRoallaPublishedKnowledge = seedAskRoallaPublished,
) {
  const text = normalizeGuideText(question)
  const sources = knowledge.sources
  const industry = sources.find((source) => source.isIndustry && textMatchesPhrases(text, source.phrases))
  const fact = sources.find((source) => !source.isIndustry && textMatchesPhrases(text, source.phrases))
  const classified = classifyGuideQuestion(question, knowledge.routePhrases)
  const followUp = /^(?:why|why that|why this|why do you recommend (?:it|that)|what(?:'s)? next|how does that work|more details|pourquoi|et ensuite|plus de details)[\s?!.,]*$/.test(text.trim())
  const source = fact?.id ?? (followUp ? previous.source : null) ?? (!classified ? industry?.id ?? null : null)
  const matched = findSource(sources, source)
  const route: GuideRoute | 'clarify-calls' | null = classified === 'clarify-calls' && !fact
    ? 'clarify-calls'
    : matched?.route
      ?? (classified === 'clarify-calls' ? null : classified ?? (followUp ? previous.route : null))
  const constraint = /\b(?:need to keep|want to keep|must keep|budget|deadline|within \d|before \w+|garder|conserver|echeance|delai)\b/.test(text)
    ? question.slice(0, 110)
    : previous.constraint

  return {
    source,
    route,
    followUp,
    context: {
      ...previous,
      industry: industry?.id ?? previous.industry,
      constraint,
      goal: previous.goal || (!followUp && route && route !== 'overview' ? question.slice(0, 115) : ''),
    } satisfies GuideContext,
  }
}

export function guideResponse(
  sourceId: GuideSourceId | null,
  route: GuideRoute | null,
  language: GuideLanguage,
  knowledge: AskRoallaPublishedKnowledge = seedAskRoallaPublished,
): { text: string; sourceLabel: string; href: AskRoallaHref } | null {
  const idx = language === 'fr' ? 1 : 0
  if (sourceId) {
    const source = findSource(knowledge.sources, sourceId)
    if (source) {
      return { text: source.answer[idx], sourceLabel: source.title[idx], href: source.href }
    }
  }
  return route
    ? { text: guideRoutes[route][language][1], sourceLabel: guideRoutes[route][language][0], href: guideRoutes[route].href }
    : null
}

export function demoPriority(answer: string): 'urgent' | 'routine' | 'review' {
  const text = normalizeGuideText(answer)
  if (/\b(?:still (?:flowing|running|leaking)|won't stop|cannot shut|can't shut|(?:isn't|not) shut off|flood\w*|coule (?:encore|toujours)|inond\w*|impossible de fermer|pas ferme)\b/.test(text)) return 'urgent'
  if (/\b(?:shut off|turned off|stopped|no longer (?:flowing|leaking)|ferme\w*|ne coule plus|arrete\w*)\b/.test(text)) return 'routine'
  return 'review'
}
