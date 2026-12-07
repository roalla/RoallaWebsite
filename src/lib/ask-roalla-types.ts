import type { GuideLanguage, GuideRoute } from './ask-roalla'

export type AskRoallaSourceStatus = 'draft' | 'published'
export type AskRoallaMissStatus = 'new' | 'drafted' | 'dismissed' | 'published'

/** String path or dynamic-route object accepted by next-intl Link. */
export type AskRoallaHref = string | { pathname: string; params: Record<string, string> }

export type AskRoallaSourceRecord = {
  id: string
  title: readonly [en: string, fr: string]
  answer: readonly [en: string, fr: string]
  href: AskRoallaHref
  route: GuideRoute | null
  phrases: string[]
  isIndustry: boolean
  status: AskRoallaSourceStatus
  sortOrder: number
  updatedBy?: string
  updatedAt?: string
}

export type AskRoallaRoutePhraseRecord = {
  routeId: string
  phrases: string[]
  sortOrder: number
  updatedBy?: string
  updatedAt?: string
}

export type AskRoallaUnresolvedRecord = {
  id: string
  question: string
  language: GuideLanguage
  pagePath: string
  status: AskRoallaMissStatus
  sourceId: string | null
  createdAt: string
  updatedAt: string
}

export type AskRoallaPublishedKnowledge = {
  sources: AskRoallaSourceRecord[]
  routePhrases: AskRoallaRoutePhraseRecord[]
}

export function parseAskRoallaHref(value: unknown): AskRoallaHref {
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (trimmed.startsWith('/')) return trimmed
    try {
      return parseAskRoallaHref(JSON.parse(trimmed))
    } catch {
      return '/assessment'
    }
  }
  if (value && typeof value === 'object' && 'pathname' in value) {
    const pathname = String((value as { pathname: unknown }).pathname)
    const rawParams = (value as { params?: unknown }).params
    if (!pathname.startsWith('/')) return '/assessment'
    if (rawParams && typeof rawParams === 'object') {
      const params: Record<string, string> = {}
      for (const [key, entry] of Object.entries(rawParams as Record<string, unknown>)) {
        if (typeof entry === 'string') params[key] = entry
      }
      return { pathname, params }
    }
    return pathname
  }
  return '/assessment'
}

export function canPublishAskRoallaSource(input: {
  titleEn: string
  titleFr: string
  answerEn: string
  answerFr: string
  phrases: string[]
}): string | null {
  if (!input.titleEn.trim() || !input.titleFr.trim()) return 'English and French titles are required to publish.'
  if (!input.answerEn.trim() || !input.answerFr.trim()) return 'English and French answers are required to publish.'
  if (input.phrases.length === 0) return 'Add at least one match phrase before publishing.'
  return null
}
