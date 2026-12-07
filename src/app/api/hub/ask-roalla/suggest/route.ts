import { NextRequest, NextResponse } from 'next/server'
import { guideInputLimit, guideRoutesList } from '@/lib/ask-roalla'
import { requireHubSession } from '@/lib/hub/auth-session'
import { canManageAskRoalla } from '@/lib/hub/permissions'
import { sanitizePhrases } from '@/lib/ask-roalla-phrases'

export async function POST(request: NextRequest) {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }

    const token = process.env.ASK_ROALLA_GATEWAY_TOKEN
    const model = process.env.ASK_ROALLA_GATEWAY_MODEL
    if (!token || !model) {
      return NextResponse.json({ error: 'AI gateway is not configured.' }, { status: 503 })
    }

    const body = await request.json()
    const question = typeof body?.question === 'string' ? body.question.trim().slice(0, guideInputLimit) : ''
    if (!question) return NextResponse.json({ error: 'Question required.' }, { status: 400 })

    const upstream = await fetch('https://ai.roalla.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        model,
        max_tokens: 500,
        messages: [
          {
            role: 'system',
            content: `You draft Ask ROALLA knowledge for a human admin to review. Return ONLY compact JSON with keys: id (camelCase slug), titleEn, titleFr, answerEn, answerFr, route (one of ${guideRoutesList.join(', ')} or null), phrases (string array of EN/FR match phrases), href (site path starting with /). Answers must be factual, concise, bilingual, and suitable for public visitors. Never invent ROALLA capabilities beyond technology advisory, communications/UCaaS, automation, AI employee/agents, digital builds, visibility, security, events, and partner evaluation.`,
          },
          { role: 'user', content: question },
        ],
      }),
    })

    if (!upstream.ok) {
      return NextResponse.json({ error: 'Draft suggestion unavailable.' }, { status: 503 })
    }

    const data = await upstream.json()
    const content = data.choices?.[0]?.message?.content
    if (typeof content !== 'string') {
      return NextResponse.json({ error: 'Draft suggestion unavailable.' }, { status: 503 })
    }

    const jsonStart = content.indexOf('{')
    const jsonEnd = content.lastIndexOf('}')
    if (jsonStart < 0 || jsonEnd <= jsonStart) {
      return NextResponse.json({ error: 'Draft suggestion was not valid JSON.' }, { status: 502 })
    }

    const draft = JSON.parse(content.slice(jsonStart, jsonEnd + 1)) as Record<string, unknown>
    return NextResponse.json({
      draft: {
        id: String(draft.id ?? 'newTopic').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'newTopic',
        titleEn: String(draft.titleEn ?? '').slice(0, 160),
        titleFr: String(draft.titleFr ?? '').slice(0, 160),
        answerEn: String(draft.answerEn ?? '').slice(0, 1200),
        answerFr: String(draft.answerFr ?? '').slice(0, 1200),
        route: guideRoutesList.includes(draft.route as typeof guideRoutesList[number]) ? draft.route : null,
        href: typeof draft.href === 'string' && draft.href.startsWith('/') ? draft.href : '/assessment',
        phrases: sanitizePhrases(draft.phrases),
        status: 'draft' as const,
        isIndustry: false,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Unauthorized or draft failed.' }, { status: 401 })
  }
}
