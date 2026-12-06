export const guideSummaryLimit = 280
const handoffKey = 'roalla:ask-guide-handoff'
const validId = /^[a-f0-9-]{36}$/i
const handoffLifetime = 10 * 60 * 1000

export function storeGuideHandoff(id: string, text: string) {
  if (!validId.test(id)) return
  try {
    sessionStorage.setItem(handoffKey, JSON.stringify({
      id, text: text.trim().slice(0, guideSummaryLimit), expires: Date.now() + handoffLifetime,
    }))
  } catch {
    // The inquiry can open with a generic starting point when storage is blocked.
  }
}

export function takeGuideHandoff(id: string) {
  if (!validId.test(id)) return null
  try {
    const stored = JSON.parse(sessionStorage.getItem(handoffKey) ?? 'null')
    if (stored?.id !== id) return null
    sessionStorage.removeItem(handoffKey)
    return stored.expires > Date.now() && typeof stored.text === 'string'
      ? stored.text.slice(0, guideSummaryLimit)
      : null
  } catch {
    return null
  }
}
