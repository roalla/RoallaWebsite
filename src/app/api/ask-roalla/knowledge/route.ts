import { getAskRoallaPublishedKnowledge } from '@/lib/ask-roalla-store'
import { seedAskRoallaPublished } from '@/lib/ask-roalla-seed'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const knowledge = await getAskRoallaPublishedKnowledge()
    return Response.json({
      sources: knowledge.sources.map((source) => ({
        id: source.id,
        title: source.title,
        answer: source.answer,
        href: source.href,
        route: source.route,
        phrases: source.phrases,
        isIndustry: source.isIndustry,
        status: 'published' as const,
        sortOrder: source.sortOrder,
      })),
      routePhrases: knowledge.routePhrases,
    }, {
      headers: { 'Cache-Control': 'public, max-age=30, stale-while-revalidate=60' },
    })
  } catch {
    return Response.json(seedAskRoallaPublished, {
      headers: { 'Cache-Control': 'public, max-age=30' },
    })
  }
}
