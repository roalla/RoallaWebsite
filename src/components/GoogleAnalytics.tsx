import { SITE_URL } from '@/lib/site'

const siteHostname = new URL(SITE_URL).hostname
const siteMeasurementId = 'G-YPHNE1VZFH'
const internalPath = /^\/(?:en\/|fr\/)?(?:auth|hub|private|delivery)(?:\/|$)/

type GoogleAnalyticsProps = {
  host: string | null
  pathname: string | null
  nonce: string | undefined
}

export default function GoogleAnalytics({ host, pathname, nonce }: GoogleAnalyticsProps) {
  if (!nonce || !pathname || internalPath.test(pathname)) return null

  const hostname = host?.split(':')[0].toLowerCase()
  const isPublicHost = hostname === siteHostname || hostname === siteHostname.replace(/^www\./, '')
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
    (isPublicHost ? siteMeasurementId : '')
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return null

  return (
    <>
      {/* Google uses the queued commands when the async loader finishes. */}
      <script
        id="google-analytics"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
        ` }}
      />
      <script async nonce={nonce} src={`https://www.googletagmanager.com/gtm.js?id=${measurementId}`} />
    </>
  )
}
