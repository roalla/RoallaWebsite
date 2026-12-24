'use client'

import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import { ArrowRight, Target } from 'lucide-react'
import { Link, usePathname } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { ASK_ROALLA_TOGGLE_EVENT } from '@/lib/ask-roalla-events'
import { getCopy, langOf } from '@/lib/site-2027'
import { cx } from './cx'

const HIDDEN_ON = /^\/(?:contact|assessment|hub|auth|private|delivery|terms|privacy|ai-policy|newsletter)(?:\/|$)/

export default function MobileGoalBar() {
  const pathname = usePathname() ?? '/'
  const t = getCopy(langOf(useLocale())).mobileBar
  const [pastHero, setPastHero] = useState(false)
  const [endVisible, setEndVisible] = useState(false)
  const [hasForm, setHasForm] = useState(false)
  const [pageHasOwnCta, setPageHasOwnCta] = useState(false)
  const [askOpen, setAskOpen] = useState(false)

  useEffect(() => {
    setAskOpen('askRoallaOpen' in document.documentElement.dataset)
    const onToggle = (event: Event) => setAskOpen(Boolean((event as CustomEvent<boolean>).detail))
    window.addEventListener(ASK_ROALLA_TOGGLE_EVENT, onToggle)
    return () => window.removeEventListener(ASK_ROALLA_TOGGLE_EVENT, onToggle)
  }, [])

  useEffect(() => {
    setHasForm(document.getElementById('goal-select') !== null)
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.6)
      setPageHasOwnCta(document.querySelector('[data-sticky-cta]') !== null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      setEndVisible(visible.size > 0)
    })
    document.querySelectorAll('#contact, footer, form').forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [pathname])

  if (HIDDEN_ON.test(pathname) || pageHasOwnCta) return null

  const show = pastHero && !endVisible && !askOpen

  return (
    <div
      aria-hidden={!show}
      className={cx(
        's27 fixed bottom-3 left-3 right-[4.75rem] z-30 transition duration-300 lg:hidden',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
      )}
    >
      <Link
        href={
          hasForm
            ? { pathname: '/', hash: 'contact' }
            : { pathname: '/contact', query: { intent: 'unsure', quick: 'outcome', conversion_source: 'mobile_goal_bar', from_page: pathname } }
        }
        tabIndex={show ? undefined : -1}
        onClick={() => trackAnalyticsEvent('mobile_goal_bar_click', { page: pathname })}
        className="flex items-center gap-2 rounded-full bg-ink-950/95 p-1.5 pl-3.5 text-white shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur"
      >
        <Target className="h-5 w-5 shrink-0 text-brand-300" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-sm font-medium">{t.prompt}</span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-500 px-3.5 py-2.5 text-sm font-semibold text-ink-950">
          {t.cta} <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </Link>
    </div>
  )
}
