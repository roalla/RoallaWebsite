export type HeaderLocation = 'desktop_header' | 'mobile_header'
type MenuChoice = { service: string; location: HeaderLocation; selectedAt: number }
const storageKey = 'roalla-how-we-help-choice'

// Keep the latest How We Help choice for a short visit, including assessment and estimate hops.
export function rememberMenuChoice(service: string, location: HeaderLocation) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({ service, location, selectedAt: Date.now() }))
  } catch {
    // Navigation also works with storage disabled.
  }
}

export function readMenuChoice(): MenuChoice | null {
  try {
    const choice = JSON.parse(sessionStorage.getItem(storageKey) || 'null')
    if (choice && typeof choice.service === 'string' && /^[a-zA-Z][a-zA-Z0-9-]{0,80}$/.test(choice.service)
      && (choice.location === 'desktop_header' || choice.location === 'mobile_header')
      && typeof choice.selectedAt === 'number' && choice.selectedAt <= Date.now()
      && Date.now() - choice.selectedAt < 30 * 60 * 1000) return choice
  } catch {
    // Ignore unavailable or outdated session data.
  }
  return null
}

export function clearMenuChoice() {
  try { sessionStorage.removeItem(storageKey) } catch { /* Storage is optional. */ }
}

export function menuInquirySource(source: string, choice: MenuChoice | null) {
  if (!choice) return source
  const [path, search] = (source || '/contact').split('?', 2)
  const query = new URLSearchParams(search)
  query.set('header_choice', choice.service)
  query.set('header_location', choice.location)
  return `${path}?${query}`
}
