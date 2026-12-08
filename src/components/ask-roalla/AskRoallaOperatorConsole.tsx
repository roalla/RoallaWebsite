'use client'

import AskRoallaAdmin from '@/components/hub/AskRoallaAdmin'
import { SSO_HOME_URL } from '@/lib/site'
import type {
  AskRoallaRoutePhraseRecord,
  AskRoallaSourceRecord,
  AskRoallaUnresolvedRecord,
} from '@/lib/ask-roalla-types'

type Props = {
  operatorName: string
  initialSources: AskRoallaSourceRecord[]
  initialRoutes: AskRoallaRoutePhraseRecord[]
  initialMisses: AskRoallaUnresolvedRecord[]
  databaseReady: boolean
}

export default function AskRoallaOperatorConsole({
  operatorName,
  initialSources,
  initialRoutes,
  initialMisses,
  databaseReady,
}: Props) {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <header className="border-b border-white/10 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
          <a href={SSO_HOME_URL} className="flex items-center gap-3" aria-label="Return to Roalla Home">
            <img src="/roalla-logo-2027.svg" alt="" width="38" height="38" className="h-9 w-9" />
            <span className="leading-none">
              <strong className="block text-lg tracking-[0.18em] text-white">ROALLA</strong>
              <span className="mt-1 block text-xs text-slate-300">Ask ROALLA admin</span>
            </span>
          </a>
          <div className="text-right text-xs text-slate-300">
            <span className="block">Signed in</span>
            <strong className="text-white">{operatorName || 'ROALLA operator'}</strong>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <AskRoallaAdmin
          initialSources={initialSources}
          initialRoutes={initialRoutes}
          initialMisses={initialMisses}
          databaseReady={databaseReady}
        />
      </div>
    </main>
  )
}
