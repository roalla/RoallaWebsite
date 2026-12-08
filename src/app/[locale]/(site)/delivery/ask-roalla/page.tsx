import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import AskRoallaOperatorConsole from '@/components/ask-roalla/AskRoallaOperatorConsole'
import { loadAskRoallaAdminData } from '@/lib/ask-roalla-admin-data'
import { getHubSession } from '@/lib/hub/auth-session'
import { canManageAskRoalla } from '@/lib/hub/permissions'
import { roallaAuthClientId } from '@/lib/roalla-auth/config'
import { SITE_URL, SSO_HOME_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Ask ROALLA admin | ROALLA',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default async function AskRoallaDeliveryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ sso_error?: string }>
}) {
  const { locale } = await params
  const query = await searchParams
  const session = await getHubSession()

  if (!session.signedIn || !session.user) {
    if (query.sso_error) {
      return (
        <main className="section" style={{ maxWidth: 640, margin: '4rem auto', padding: '0 1.25rem' }}>
          <h1>Sign-in handoff failed</h1>
          <p>The site could not finish signing you in. Open Ask ROALLA admin again from SSO Home.</p>
        </main>
      )
    }
    const returnUrl = `${SITE_URL}/${locale}/delivery/ask-roalla`
    const clientId = roallaAuthClientId() || 'roalla'
    redirect(
      `${SSO_HOME_URL.replace('/home.html', '')}/api/session/app-sso?client_id=${encodeURIComponent(clientId)}&return_url=${encodeURIComponent(returnUrl)}`,
    )
  }

  if (!canManageAskRoalla(session.user.role)) redirect(SSO_HOME_URL)

  const { databaseReady, sources, routes, misses } = await loadAskRoallaAdminData()

  return (
    <AskRoallaOperatorConsole
      operatorName={session.user.name || session.user.email}
      initialSources={sources}
      initialRoutes={routes}
      initialMisses={misses}
      databaseReady={databaseReady}
    />
  )
}
