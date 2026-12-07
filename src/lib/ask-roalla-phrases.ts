/** Normalize visitor text the same way matching does. */
export function normalizeGuideText(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’‘]/g, "'")
}

/** Escape a phrase so it can be embedded in a RegExp safely. */
export function escapeGuidePhrase(phrase: string) {
  return phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Compile admin-edited phrases into a case-insensitive matcher.
 * Multi-word phrases match as substrings after normalization; single tokens use word boundaries.
 */
export function compileGuidePhrases(phrases: readonly string[]): RegExp | null {
  const parts = phrases
    .map((phrase) => normalizeGuideText(phrase).trim())
    .filter(Boolean)
    .map((phrase) => {
      const escaped = escapeGuidePhrase(phrase)
      return /\s/.test(phrase) ? escaped : `\\b${escaped}\\b`
    })
  if (parts.length === 0) return null
  return new RegExp(`(?:${parts.join('|')})`, 'i')
}

export function textMatchesPhrases(text: string, phrases: readonly string[]) {
  const matcher = compileGuidePhrases(phrases)
  if (!matcher) return false
  return matcher.test(normalizeGuideText(text))
}

export function sanitizePhrases(value: unknown, limit = 40): string[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  const phrases: string[] = []
  for (const item of value) {
    if (typeof item !== 'string') continue
    const phrase = item.trim().slice(0, 80)
    if (!phrase) continue
    const key = normalizeGuideText(phrase)
    if (seen.has(key)) continue
    seen.add(key)
    phrases.push(phrase)
    if (phrases.length >= limit) break
  }
  return phrases
}
