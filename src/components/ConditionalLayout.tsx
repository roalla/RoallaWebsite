'use client'

import { usePathname } from 'next/navigation'
import { useLocale } from 'next-intl'
import type { InsightSlug } from '@/lib/insights'
import AskRoalla from './ask-roalla/AskRoalla'
import Header, { type ContentCounts } from './site2027/Header'
import MobileGoalBar from './site2027/MobileGoalBar'
import Footer from './Footer'

export default function ConditionalLayout({
  children,
  askRoallaGatewayEnabled,
  contentCounts,
}: {
  children: React.ReactNode
  featuredInsightSlugs?: readonly InsightSlug[]
  askRoallaGatewayEnabled: boolean
  contentCounts: ContentCounts
}) {
  const pathname = usePathname()?.replace(/^\/(?:en|fr)(?=\/|$)/, '') || '/'
  const language = useLocale() === 'fr' ? 'fr' : 'en'
  const showGuide = !/^\/(?:hub|auth|private|delivery)(?:\/|$)/.test(pathname)
  const isOperatorTool = pathname?.startsWith('/hub') || pathname?.startsWith('/delivery')
  const isAuthCallback = pathname?.startsWith('/auth/callback')

  if (isOperatorTool || isAuthCallback) {
    return <>{children}</>
  }

  return (
    <>
      <Header counts={contentCounts} />
      <main id="main-content" tabIndex={-1} className="min-w-0 overflow-x-clip bg-white">{children}</main>
      <Footer />
      <MobileGoalBar />
      {showGuide && <AskRoalla key={language} language={language} pagePath={pathname} gatewayEnabled={askRoallaGatewayEnabled} />}
    </>
  )
}
