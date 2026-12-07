import { unstable_cache, revalidateTag } from 'next/cache'
import { dbConfigured, dbQuery } from '@/lib/db'
import { guideInputLimit, isGuideRoute, type GuideLanguage } from '@/lib/ask-roalla'
import { seedAskRoallaRoutePhrases, seedAskRoallaSources } from '@/lib/ask-roalla-seed'
import { sanitizePhrases } from '@/lib/ask-roalla-phrases'
import {
  canPublishAskRoallaSource,
  parseAskRoallaHref,
  type AskRoallaMissStatus,
  type AskRoallaPublishedKnowledge,
  type AskRoallaRoutePhraseRecord,
  type AskRoallaSourceRecord,
  type AskRoallaSourceStatus,
  type AskRoallaUnresolvedRecord,
} from '@/lib/ask-roalla-types'

const knowledgeTag = 'ask-roalla-knowledge'

function rowToSource(row: Record<string, unknown>): AskRoallaSourceRecord {
  return {
    id: String(row.id),
    title: [String(row.title_en ?? ''), String(row.title_fr ?? '')],
    answer: [String(row.answer_en ?? ''), String(row.answer_fr ?? '')],
    href: parseAskRoallaHref(row.href),
    route: isGuideRoute(row.route) ? row.route : null,
    phrases: Array.isArray(row.phrases) ? row.phrases.map(String) : [],
    isIndustry: Boolean(row.is_industry),
    status: row.status === 'published' ? 'published' : 'draft',
    sortOrder: Number(row.sort_order ?? 0),
    updatedBy: row.updated_by != null ? String(row.updated_by) : undefined,
    updatedAt: row.updated_at instanceof Date ? row.updated_at.toISOString() : row.updated_at ? String(row.updated_at) : undefined,
  }
}

function rowToRoutePhrases(row: Record<string, unknown>): AskRoallaRoutePhraseRecord {
  return {
    routeId: String(row.route_id),
    phrases: Array.isArray(row.phrases) ? row.phrases.map(String) : [],
    sortOrder: Number(row.sort_order ?? 0),
    updatedBy: row.updated_by != null ? String(row.updated_by) : undefined,
    updatedAt: row.updated_at instanceof Date ? row.updated_at.toISOString() : row.updated_at ? String(row.updated_at) : undefined,
  }
}

function rowToMiss(row: Record<string, unknown>): AskRoallaUnresolvedRecord {
  const status = String(row.status ?? 'new')
  return {
    id: String(row.id),
    question: String(row.question ?? ''),
    language: row.language === 'fr' ? 'fr' : 'en',
    pagePath: String(row.page_path ?? ''),
    status: (['new', 'drafted', 'dismissed', 'published'].includes(status)
      ? status
      : 'new') as AskRoallaMissStatus,
    sourceId: row.source_id != null ? String(row.source_id) : null,
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at ?? ''),
    updatedAt: row.updated_at instanceof Date ? row.updated_at.toISOString() : String(row.updated_at ?? ''),
  }
}

export async function seedAskRoallaIfEmpty(): Promise<void> {
  if (!dbConfigured()) return
  const existing = await dbQuery(`SELECT COUNT(*)::int AS count FROM ask_roalla_sources`)
  if (Number(existing.rows[0]?.count ?? 0) > 0) return

  for (const source of seedAskRoallaSources) {
    await dbQuery(
      `INSERT INTO ask_roalla_sources (
         id, title_en, title_fr, answer_en, answer_fr, href, route, phrases,
         is_industry, status, sort_order, updated_by
       ) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,'seed')
       ON CONFLICT (id) DO NOTHING`,
      [
        source.id,
        source.title[0],
        source.title[1],
        source.answer[0],
        source.answer[1],
        JSON.stringify(source.href),
        source.route,
        source.phrases,
        source.isIndustry,
        source.status,
        source.sortOrder,
      ],
    )
  }

  for (const entry of seedAskRoallaRoutePhrases) {
    await dbQuery(
      `INSERT INTO ask_roalla_route_phrases (route_id, phrases, sort_order, updated_by)
       VALUES ($1,$2,$3,'seed')
       ON CONFLICT (route_id) DO NOTHING`,
      [entry.routeId, entry.phrases, entry.sortOrder],
    )
  }
}

async function loadSourcesFromDb(status?: AskRoallaSourceStatus): Promise<AskRoallaSourceRecord[] | null> {
  try {
    if (!dbConfigured()) return null
    await seedAskRoallaIfEmpty()
    const res = status
      ? await dbQuery(
          `SELECT * FROM ask_roalla_sources WHERE status = $1 ORDER BY sort_order ASC, id ASC`,
          [status],
        )
      : await dbQuery(`SELECT * FROM ask_roalla_sources ORDER BY sort_order ASC, id ASC`)
    return res.rows.map((row) => rowToSource(row as Record<string, unknown>))
  } catch {
    return null
  }
}

async function loadRoutePhrasesFromDb(): Promise<AskRoallaRoutePhraseRecord[] | null> {
  try {
    if (!dbConfigured()) return null
    await seedAskRoallaIfEmpty()
    const res = await dbQuery(
      `SELECT * FROM ask_roalla_route_phrases ORDER BY sort_order ASC, route_id ASC`,
    )
    return res.rows.map((row) => rowToRoutePhrases(row as Record<string, unknown>))
  } catch {
    return null
  }
}

export async function loadAskRoallaPublishedKnowledge(): Promise<AskRoallaPublishedKnowledge> {
  const [sources, routePhrases] = await Promise.all([
    loadSourcesFromDb('published'),
    loadRoutePhrasesFromDb(),
  ])
  if (!sources?.length) {
    return {
      sources: seedAskRoallaSources.filter((source) => source.status === 'published'),
      routePhrases: routePhrases?.length ? routePhrases : seedAskRoallaRoutePhrases,
    }
  }
  return {
    sources,
    routePhrases: routePhrases?.length ? routePhrases : seedAskRoallaRoutePhrases,
  }
}

export const getAskRoallaPublishedKnowledge = unstable_cache(
  async () => loadAskRoallaPublishedKnowledge(),
  ['ask-roalla-published-knowledge'],
  { revalidate: 60, tags: [knowledgeTag] },
)

export async function listAskRoallaSources(): Promise<AskRoallaSourceRecord[]> {
  return (await loadSourcesFromDb()) ?? seedAskRoallaSources
}

export async function listAskRoallaRoutePhrases(): Promise<AskRoallaRoutePhraseRecord[]> {
  return (await loadRoutePhrasesFromDb()) ?? seedAskRoallaRoutePhrases
}

export type AskRoallaSourceInput = {
  id: string
  titleEn: string
  titleFr: string
  answerEn: string
  answerFr: string
  href: unknown
  route: string | null
  phrases: unknown
  isIndustry: boolean
  status: AskRoallaSourceStatus
  sortOrder?: number
  updatedBy: string
}

export async function upsertAskRoallaSource(input: AskRoallaSourceInput): Promise<AskRoallaSourceRecord> {
  const id = input.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 64)
  if (!id) throw new Error('A source id is required.')
  const phrases = sanitizePhrases(input.phrases)
  const status: AskRoallaSourceStatus = input.status === 'published' ? 'published' : 'draft'
  if (status === 'published') {
    const error = canPublishAskRoallaSource({
      titleEn: input.titleEn,
      titleFr: input.titleFr,
      answerEn: input.answerEn,
      answerFr: input.answerFr,
      phrases,
    })
    if (error) throw new Error(error)
  }
  const href = parseAskRoallaHref(input.href)
  const route = isGuideRoute(input.route) ? input.route : null
  const sortOrder = Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : 100

  await dbQuery(
    `INSERT INTO ask_roalla_sources (
       id, title_en, title_fr, answer_en, answer_fr, href, route, phrases,
       is_industry, status, sort_order, updated_by, updated_at
     ) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12,NOW())
     ON CONFLICT (id) DO UPDATE SET
       title_en = EXCLUDED.title_en,
       title_fr = EXCLUDED.title_fr,
       answer_en = EXCLUDED.answer_en,
       answer_fr = EXCLUDED.answer_fr,
       href = EXCLUDED.href,
       route = EXCLUDED.route,
       phrases = EXCLUDED.phrases,
       is_industry = EXCLUDED.is_industry,
       status = EXCLUDED.status,
       sort_order = EXCLUDED.sort_order,
       updated_by = EXCLUDED.updated_by,
       updated_at = NOW()`,
    [
      id,
      input.titleEn.trim().slice(0, 160),
      input.titleFr.trim().slice(0, 160),
      input.answerEn.trim().slice(0, 1200),
      input.answerFr.trim().slice(0, 1200),
      JSON.stringify(href),
      route,
      phrases,
      Boolean(input.isIndustry),
      status,
      sortOrder,
      input.updatedBy.slice(0, 200),
    ],
  )
  revalidateTag(knowledgeTag)
  const res = await dbQuery(`SELECT * FROM ask_roalla_sources WHERE id = $1`, [id])
  return rowToSource(res.rows[0] as Record<string, unknown>)
}

export async function deleteAskRoallaSource(id: string): Promise<void> {
  await dbQuery(`DELETE FROM ask_roalla_sources WHERE id = $1`, [id])
  revalidateTag(knowledgeTag)
}

export async function saveAskRoallaRoutePhrases(input: {
  routeId: string
  phrases: unknown
  sortOrder?: number
  updatedBy: string
}): Promise<AskRoallaRoutePhraseRecord> {
  if (!isGuideRoute(input.routeId)) throw new Error('Unknown route.')
  const phrases = sanitizePhrases(input.phrases)
  const sortOrder = Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : 100
  await dbQuery(
    `INSERT INTO ask_roalla_route_phrases (route_id, phrases, sort_order, updated_by, updated_at)
     VALUES ($1,$2,$3,$4,NOW())
     ON CONFLICT (route_id) DO UPDATE SET
       phrases = EXCLUDED.phrases,
       sort_order = EXCLUDED.sort_order,
       updated_by = EXCLUDED.updated_by,
       updated_at = NOW()`,
    [input.routeId, phrases, sortOrder, input.updatedBy.slice(0, 200)],
  )
  revalidateTag(knowledgeTag)
  const res = await dbQuery(`SELECT * FROM ask_roalla_route_phrases WHERE route_id = $1`, [input.routeId])
  return rowToRoutePhrases(res.rows[0] as Record<string, unknown>)
}

export function missLoggingEnabled() {
  if (!dbConfigured()) return false
  const flag = process.env.ASK_ROALLA_MISS_LOGGING?.trim().toLowerCase()
  if (flag === '0' || flag === 'false' || flag === 'off') return false
  return true
}

export async function logAskRoallaUnresolved(input: {
  question: string
  language: GuideLanguage
  pagePath: string
}): Promise<{ id: string } | null> {
  if (!missLoggingEnabled()) return null
  const question = input.question.trim().slice(0, guideInputLimit)
  if (!question) return null
  const pagePath = input.pagePath.trim().slice(0, 200)
  const language = input.language === 'fr' ? 'fr' : 'en'

  const recent = await dbQuery(
    `SELECT id FROM ask_roalla_unresolved
     WHERE question = $1 AND language = $2 AND created_at > NOW() - INTERVAL '7 days'
     ORDER BY created_at DESC LIMIT 1`,
    [question, language],
  )
  if (recent.rows[0]?.id) {
    await dbQuery(
      `UPDATE ask_roalla_unresolved SET page_path = $2, updated_at = NOW() WHERE id = $1`,
      [recent.rows[0].id, pagePath],
    )
    return { id: String(recent.rows[0].id) }
  }

  const res = await dbQuery(
    `INSERT INTO ask_roalla_unresolved (question, language, page_path)
     VALUES ($1,$2,$3)
     RETURNING id`,
    [question, language, pagePath],
  )
  return { id: String(res.rows[0].id) }
}

export async function listAskRoallaUnresolved(status?: AskRoallaMissStatus): Promise<AskRoallaUnresolvedRecord[]> {
  const res = status
    ? await dbQuery(
        `SELECT * FROM ask_roalla_unresolved WHERE status = $1 ORDER BY created_at DESC LIMIT 200`,
        [status],
      )
    : await dbQuery(`SELECT * FROM ask_roalla_unresolved ORDER BY created_at DESC LIMIT 200`)
  return res.rows.map((row) => rowToMiss(row as Record<string, unknown>))
}

export async function updateAskRoallaUnresolved(input: {
  id: string
  status: AskRoallaMissStatus
  sourceId?: string | null
}): Promise<AskRoallaUnresolvedRecord> {
  const res = await dbQuery(
    `UPDATE ask_roalla_unresolved
     SET status = $2, source_id = $3, updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [input.id, input.status, input.sourceId ?? null],
  )
  if (!res.rows[0]) throw new Error('Miss not found.')
  return rowToMiss(res.rows[0] as Record<string, unknown>)
}
