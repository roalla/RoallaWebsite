import { NextRequest, NextResponse } from 'next/server'
import { dbConfigured } from '@/lib/db'
import { requireHubSession } from '@/lib/hub/auth-session'
import { canManageAskRoalla } from '@/lib/hub/permissions'
import { listAskRoallaUnresolved, updateAskRoallaUnresolved } from '@/lib/ask-roalla-store'
import type { AskRoallaMissStatus } from '@/lib/ask-roalla-types'

const statuses: AskRoallaMissStatus[] = ['new', 'drafted', 'dismissed', 'published']

export async function GET(request: NextRequest) {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }
    if (!dbConfigured()) {
      return NextResponse.json({ misses: [], databaseReady: false })
    }
    const statusParam = new URL(request.url).searchParams.get('status')
    const status = statuses.includes(statusParam as AskRoallaMissStatus)
      ? (statusParam as AskRoallaMissStatus)
      : undefined
    const misses = await listAskRoallaUnresolved(status)
    return NextResponse.json({ misses, databaseReady: true })
  } catch {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }
    if (!dbConfigured()) {
      return NextResponse.json({ error: 'Database not configured.' }, { status: 503 })
    }
    const body = await request.json()
    const id = String(body?.id ?? '')
    const status = body?.status as AskRoallaMissStatus
    if (!id || !statuses.includes(status)) {
      return NextResponse.json({ error: 'Valid id and status are required.' }, { status: 400 })
    }
    const miss = await updateAskRoallaUnresolved({
      id,
      status,
      sourceId: typeof body?.sourceId === 'string' ? body.sourceId : null,
    })
    return NextResponse.json({ miss })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to update miss.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
