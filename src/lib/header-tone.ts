import { campaignReviewIds } from '@/lib/campaign-review-content'

/** Viewport band used to decide whether the fixed header sits over dark content */
const HEADER_TONE_BAND_PX = 88

/** First paint for routes whose hero is dark before the tone observer connects. */
export function headerStartsOverDark(pathname: string): boolean {
  return (
    pathname === '/' ||
    pathname.startsWith('/outcomes/') ||
    pathname === '/solutions' ||
    pathname.startsWith('/solutions/') ||
    pathname === '/industries' ||
    pathname.startsWith('/industries/') ||
    pathname === '/executive-insights' ||
    pathname === '/about' ||
    pathname === '/partners' ||
    pathname.startsWith('/partners/') ||
    pathname === '/services/ai-business-team' ||
    pathname === '/services/business-technology-risk' ||
    pathname === '/services/canadian-digital-sovereignty' ||
    pathname === '/services/post-quantum-readiness' ||
    pathname === '/services/critical-technology-supplier-review' ||
    pathname === '/services/small-business-security-privacy-checkup' ||
    pathname === '/services/customer-conversion-systems' ||
    campaignReviewIds.some((id) => pathname === `/${id}`)
  )
}

export function observeHeaderTone(onChange: (overDark: boolean) => void, pathname: string): () => void {
  let mutationObserver: MutationObserver | null = null
  let observer: IntersectionObserver | null = null
  let frame: number | null = null
  const intersecting = new Set<Element>()

  const connect = () => {
    observer?.disconnect()
    intersecting.clear()
    const targets = document.querySelectorAll('[data-header-tone="dark"]')
    if (targets.length === 0) {
      onChange(headerStartsOverDark(pathname))
      return
    }
    const bottomInset = Math.max(window.innerHeight - HEADER_TONE_BAND_PX, 0)
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target)
          else intersecting.delete(entry.target)
        }
        onChange(intersecting.size > 0)
      },
      { rootMargin: `0px 0px -${bottomInset}px 0px`, threshold: 0 },
    )
    targets.forEach((node) => observer?.observe(node))
  }

  const schedule = () => {
    if (frame !== null) return
    frame = window.requestAnimationFrame(() => {
      frame = null
      connect()
    })
  }

  schedule()
  window.addEventListener('resize', schedule)
  if (typeof MutationObserver !== 'undefined' && document.body) {
    mutationObserver = new MutationObserver(schedule)
    mutationObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-header-tone'],
      childList: true,
      subtree: true,
    })
  }
  return () => {
    window.removeEventListener('resize', schedule)
    mutationObserver?.disconnect()
    if (frame !== null) window.cancelAnimationFrame(frame)
    observer?.disconnect()
  }
}
