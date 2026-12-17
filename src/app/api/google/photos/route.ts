import { getPhotos, placesEnabled } from '@/lib/places'
import { limited } from '@/lib/rate-limit'

const headers = { 'Cache-Control': 'no-store' }
export const dynamic = 'force-dynamic'

export async function GET() {
  if (!placesEnabled) return Response.json({ error: 'not_configured' }, { status: 503, headers })
  if (await limited('photos', 10, 60_000)) return Response.json({ error: 'rate_limited' }, { status: 429, headers })
  try {
    return Response.json(await getPhotos(), { headers })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'upstream' }, { status: 502, headers })
  }
}
