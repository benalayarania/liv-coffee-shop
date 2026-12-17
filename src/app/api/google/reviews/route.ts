import { isLocale } from '@/lib/locales'
import { getReviews, placesEnabled } from '@/lib/places'
import { limited } from '@/lib/rate-limit'

const headers = { 'Cache-Control': 'no-store' }

export async function GET(request: Request) {
  if (!placesEnabled) return Response.json({ error: 'not_configured' }, { status: 503, headers })
  if (await limited('reviews', 20, 60_000)) return Response.json({ error: 'rate_limited' }, { status: 429, headers })
  const lang = new URL(request.url).searchParams.get('lang') ?? 'fr'
  try {
    return Response.json(await getReviews(isLocale(lang) ? lang : 'fr'), { headers })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'upstream' }, { status: 502, headers })
  }
}
