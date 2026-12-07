import type { InsightSlug } from '@/lib/insights'

export const INSIGHT_BODY_KEYS = ['p1', 'p2', 'p3', 'p4'] as const

/** Conservative rate for short-form business content on the web. */
const WORDS_PER_MINUTE = 200

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

export function estimateReadMinutes(body: string): number {
  return Math.max(1, Math.ceil(countWords(body) / WORDS_PER_MINUTE))
}

export function insightBodyText(getParagraph: (key: (typeof INSIGHT_BODY_KEYS)[number]) => string): string {
  return INSIGHT_BODY_KEYS.map(getParagraph).join(' ')
}

export function insightReadMinutesFromParagraphs(
  getParagraph: (key: (typeof INSIGHT_BODY_KEYS)[number]) => string,
): number {
  return estimateReadMinutes(insightBodyText(getParagraph))
}

type InsightTranslator = {
  (key: `${InsightSlug}.${(typeof INSIGHT_BODY_KEYS)[number]}`): string
  (key: 'minRead', values: { count: number }): string
}

export function formatInsightReadTime(t: InsightTranslator, slug: InsightSlug): string {
  if (slug === 'saas-ai-business-technology-risk') {
    return t('minRead', { count: 8 })
  }
  if (slug === 'unified-communications-contact-centre-outlook-2027') {
    return t('minRead', { count: 15 })
  }
  if (slug === 'web-development-digital-experience-outlook-2027') {
    return t('minRead', { count: 14 })
  }
  if (slug === 'website-optimized-search-analytics-90-day-review') {
    return t('minRead', { count: 9 })
  }
  if (slug === 'analog-to-ip-business-telephony') {
    return t('minRead', { count: 8 })
  }
  if (slug === 'what-to-expect-soc-2-examination-saas') {
    return t('minRead', { count: 9 })
  }
  if (slug === 'networking-roi-solopreneurs-small-business') {
    return t('minRead', { count: 9 })
  }
  if (slug === 'geo-seo-aeo-and-bots') {
    return t('minRead', { count: 10 })
  }
  if (slug === 'contrast-text-size-accessibility-conversion') {
    return t('minRead', { count: 8 })
  }
  if (slug === 'free-website-builder-seo-ai-visibility-tradeoffs') {
    return t('minRead', { count: 9 })
  }
  if (slug === 'is-your-website-builder-limiting-growth') {
    return t('minRead', { count: 7 })
  }
  return t('minRead', { count: 5 })
}
