import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import AskRoallaAdmin from '@/components/hub/AskRoallaAdmin'
import { dbConfigured } from '@/lib/db'
import { getHubSession } from '@/lib/hub/auth-session'
import { canManageAskRoalla } from '@/lib/hub/permissions'
import {
  listAskRoallaRoutePhrases,
  listAskRoallaSources,
  listAskRoallaUnresolved,
} from '@/lib/ask-roalla-store'
import { seedAskRoallaRoutePhrases, seedAskRoallaSources } from '@/lib/ask-roalla-seed'
import { SSO_HOME_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Ask ROALLA | Website CMS (legacy)',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ locale: string }> }

export default async function HubAskRoallaPage({ params }: Props) {
  const { locale } = await params
  const session = await getHubSession()
  if (!session.signedIn || !session.user) redirect(SSO_HOME_URL)
  if (!canManageAskRoalla(session.user.role)) redirect(`/${locale}/hub`)

  const ready = dbConfigured()
  const [sources, routes, misses] = await Promise.all([
    ready ? listAskRoallaSources() : Promise.resolve(seedAskRoallaSources),
    ready ? listAskRoallaRoutePhrases() : Promise.resolve(seedAskRoallaRoutePhrases),
    ready ? listAskRoallaUnresolved() : Promise.resolve([]),
  ])

  return (
    <AskRoallaAdmin
      initialSources={sources}
      initialRoutes={routes}
      initialMisses={misses}
      databaseReady={ready}
    />
  )
}
