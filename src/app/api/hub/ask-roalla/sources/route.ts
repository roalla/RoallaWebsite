import { NextRequest, NextResponse } from 'next/server'
import { dbConfigured } from '@/lib/db'
import { requireHubSession } from '@/lib/hub/auth-session'
import { canManageAskRoalla } from '@/lib/hub/permissions'
import {
  deleteAskRoallaSource,
  listAskRoallaSources,
  upsertAskRoallaSource,
} from '@/lib/ask-roalla-store'

export async function GET() {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }
    const sources = await listAskRoallaSources()
    return NextResponse.json({ sources, databaseReady: dbConfigured() })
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
    const source = await upsertAskRoallaSource({
      id: String(body?.id ?? ''),
      titleEn: String(body?.titleEn ?? ''),
      titleFr: String(body?.titleFr ?? ''),
      answerEn: String(body?.answerEn ?? ''),
      answerFr: String(body?.answerFr ?? ''),
      href: body?.href,
      route: body?.route ?? null,
      phrases: body?.phrases,
      isIndustry: Boolean(body?.isIndustry),
      status: body?.status === 'published' ? 'published' : 'draft',
      sortOrder: body?.sortOrder,
      updatedBy: user.email || user.id,
    })
    return NextResponse.json({ source })
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
    }
    const message = error instanceof Error ? error.message : 'Unable to save source.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { user } = await requireHubSession()
    if (!canManageAskRoalla(user.role)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }
    if (!dbConfigured()) {
      return NextResponse.json({ error: 'Database not configured.' }, { status: 503 })
    }
    const id = new URL(request.url).searchParams.get('id')?.trim()
    if (!id) return NextResponse.json({ error: 'Source id required.' }, { status: 400 })
    await deleteAskRoallaSource(id)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }
}
