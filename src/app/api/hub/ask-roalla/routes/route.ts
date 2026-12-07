import { NextRequest, NextResponse } from 'next/server'
import { dbConfigured } from '@/lib/db'
import { requireHubSession } from '@/lib/hub/auth-session'
import { canManageAskRoalla } from '@/lib/hub/permissions'
import { listAskRoallaRoutePhrases, saveAskRoallaRoutePhrases } from '@/lib/ask-roalla-store'

export async function GET() {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }
    const routes = await listAskRoallaRoutePhrases()
    return NextResponse.json({ routes, databaseReady: dbConfigured() })
  } catch {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }
    if (!dbConfigured()) {
      return NextResponse.json({ error: 'Database not configured.' }, { status: 503 })
    }
    const body = await request.json()
    const route = await saveAskRoallaRoutePhrases({
      routeId: String(body?.routeId ?? ''),
      phrases: body?.phrases,
      sortOrder: body?.sortOrder,
      updatedBy: user.email || user.id,
    })
    return NextResponse.json({ route })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save route phrases.'
    return NextResponse.json({ error: message }, { status: message.includes('Unauthorized') ? 401 : 400 })
  }
}
