import { NextRequest, NextResponse } from 'next/server'
import { guideInputLimit } from '@/lib/ask-roalla'
import { emptyGuideContext, guideResponse, matchGuideTurn } from '@/lib/ask-roalla-knowledge'
import { requireHubSession } from '@/lib/hub/auth-session'
import { canManageAskRoalla } from '@/lib/hub/permissions'
import { getAskRoallaPublishedKnowledge, listAskRoallaSources } from '@/lib/ask-roalla-store'
import { seedAskRoallaRoutePhrases } from '@/lib/ask-roalla-seed'

export async function POST(request: NextRequest) {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }

    const body = await request.json()
    const question = typeof body?.question === 'string' ? body.question.trim().slice(0, guideInputLimit) : ''
    if (!question) return NextResponse.json({ error: 'Question required.' }, { status: 400 })

    const includeDrafts = Boolean(body?.includeDrafts)
    const [published, allSources] = await Promise.all([
      getAskRoallaPublishedKnowledge(),
      includeDrafts ? listAskRoallaSources() : Promise.resolve(null),
    ])
    const knowledge = {
      sources: includeDrafts && allSources
        ? allSources.filter((source) => source.status === 'published' || source.status === 'draft')
        : published.sources,
      routePhrases: published.routePhrases.length ? published.routePhrases : seedAskRoallaRoutePhrases,
    }
    const turn = matchGuideTurn(question, emptyGuideContext, knowledge)
    const response = guideResponse(turn.source, turn.route === 'clarify-calls' ? null : turn.route, 'en', knowledge)
    return NextResponse.json({
      source: turn.source,
      route: turn.route,
      followUp: turn.followUp,
      preview: response,
    })
  } catch {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }
}
