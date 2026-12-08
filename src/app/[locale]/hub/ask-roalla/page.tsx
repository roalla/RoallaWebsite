import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Ask ROALLA admin | ROALLA',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ locale: string }> }

/** Legacy Hub bookmark — Ask ROALLA admin now launches from SSO Home via /delivery/ask-roalla. */
export default async function HubAskRoallaRedirectPage({ params }: Props) {
  const { locale } = await params
  redirect(`/${locale}/delivery/ask-roalla`)
}
