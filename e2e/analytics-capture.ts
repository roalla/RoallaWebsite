import type { Page } from '@playwright/test'

export type CapturedEvent = { name: string; parameters: Record<string, string> }

/**
 * Collects `gtag('event', …)` calls from `window.dataLayer`, so the same assertions work locally
 * (no Google tag) and on www.roalla.com (Google's inline `gtag` and `dataLayer.push` replace any stub).
 */
export async function captureAnalytics(page: Page) {
  const events: CapturedEvent[] = []
  await page.exposeFunction('__captureAnalyticsEvent', (name: string, parameters: Record<string, string>) =>
    events.push({ name, parameters: parameters ?? {} }),
  )
  await page.addInitScript(() => {
    type Entry = ArrayLike<unknown>
    const analyticsWindow = window as typeof window & {
      dataLayer?: Entry[]
      gtag?: (...args: unknown[]) => void
      __captureAnalyticsEvent: (name: string, parameters: Record<string, string>) => void
    }
    const dataLayer = (analyticsWindow.dataLayer = analyticsWindow.dataLayer || [])
    let push: (...entries: Entry[]) => number = Array.prototype.push
    Object.defineProperty(dataLayer, 'push', {
      configurable: true,
      get: () => (...entries: Entry[]) => {
        for (const entry of entries) {
          if (entry && typeof entry === 'object' && entry[0] === 'event' && typeof entry[1] === 'string') {
            analyticsWindow.__captureAnalyticsEvent(entry[1], (entry[2] ?? {}) as Record<string, string>)
          }
        }
        return push.apply(dataLayer, entries)
      },
      set: (next: typeof push) => {
        push = next
      },
    })
    if (!analyticsWindow.gtag) {
      analyticsWindow.gtag = function gtag() {
        analyticsWindow.dataLayer!.push(arguments)
      }
    }
  })
  return events
}
