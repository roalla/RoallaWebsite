import { guideInputLimit, type GuideLanguage } from '@/lib/ask-roalla'
import { logAskRoallaUnresolved, missLoggingEnabled } from '@/lib/ask-roalla-store'
import { publicSiteOrigin } from '@/lib/public-origin'

const maxBodyBytes = 1024

async function readMissInput(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) return null
  const decoder = new TextDecoder()
  let bytes = 0
  let text = ''
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > maxBodyBytes) {
        void reader.cancel()
        return null
      }
      text += decoder.decode(value, { stream: true })
    }
    const body = JSON.parse(text + decoder.decode())
    if (typeof body?.question !== 'string' || !body.question.trim()) return null
    if (body.question.length > guideInputLimit) return null
    const language: GuideLanguage = body.language === 'fr' ? 'fr' : 'en'
    const pagePath = typeof body.pagePath === 'string' ? body.pagePath.slice(0, 200) : ''
    return { question: body.question.trim(), language, pagePath }
  } catch {
    return null
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request) {
  if (!missLoggingEnabled()) return Response.json({ ok: true, stored: false })

  const origin = request.headers.get('origin')
  const expected = publicSiteOrigin({
    host: request.headers.get('host'),
    forwardedHost: request.headers.get('x-forwarded-host'),
    forwardedProto: request.headers.get('x-forwarded-proto'),
    origin,
  })
  if (!origin || origin !== expected || request.headers.get('sec-fetch-site') === 'cross-site') {
    return Response.json({ ok: false }, { status: 403 })
  }

  const input = await readMissInput(request)
  if (!input) return Response.json({ ok: false }, { status: 400 })

  try {
    const stored = await logAskRoallaUnresolved(input)
    return Response.json({ ok: true, stored: Boolean(stored), id: stored?.id ?? null })
  } catch {
    return Response.json({ ok: true, stored: false })
  }
}
