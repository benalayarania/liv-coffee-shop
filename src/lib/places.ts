import 'server-only'
import { site } from './site'

/**
 * Google Places API (New). Google's terms do not allow storing reviews or photos,
 * so every call is `no-store` and nothing is written to disk.
 */
const key = process.env.GOOGLE_PLACES_API_KEY
export const placesEnabled = Boolean(key)
const base = 'https://places.googleapis.com/v1'

async function call<T>(path: string, fields?: string): Promise<T> {
  const res = await fetch(`${base}/${path}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
    headers: { 'X-Goog-Api-Key': key!, ...(fields ? { 'X-Goog-FieldMask': fields } : {}) },
  })
  if (!res.ok) throw new Error(`Places API ${res.status}`)
  return res.json() as Promise<T>
}

type Author = { displayName?: string; uri?: string; photoUri?: string }
type RawReview = {
  name: string
  rating: number
  relativePublishTimeDescription?: string
  text?: { text: string }
  authorAttribution?: Author
}
type RawPhoto = { name: string; widthPx: number; heightPx: number; authorAttributions?: Author[] }

export type LiveReview = { id: string; author: string; authorUrl?: string; avatar?: string; rating: number; text: string; when: string }
export type LiveReviews = { rating: number; count: number; reviews: LiveReview[] }
export type LivePhoto = { src: string; width: number; height: number; author: string; authorUrl?: string }

export async function getReviews(lang: string): Promise<LiveReviews> {
  const d = await call<{ rating: number; userRatingCount: number; reviews?: RawReview[] }>(
    `places/${site.placeId}?languageCode=${lang}`,
    'rating,userRatingCount,reviews',
  )
  return {
    rating: d.rating,
    count: d.userRatingCount,
    reviews: (d.reviews ?? [])
      .filter((r) => r.text?.text)
      .map((r) => ({
        id: r.name,
        author: r.authorAttribution?.displayName ?? 'Google',
        authorUrl: r.authorAttribution?.uri,
        avatar: r.authorAttribution?.photoUri,
        rating: r.rating,
        text: r.text!.text,
        when: r.relativePublishTimeDescription ?? '',
      })),
  }
}

export async function getPhotos(): Promise<LivePhoto[]> {
  const d = await call<{ photos?: RawPhoto[] }>(`places/${site.placeId}`, 'photos')
  const shots = await Promise.allSettled(
    (d.photos ?? []).map(async (p) => {
      const m = await call<{ photoUri: string }>(`${p.name}/media?maxWidthPx=1600&skipHttpRedirect=true`)
      const a = p.authorAttributions?.[0]
      return { src: m.photoUri, width: p.widthPx, height: p.heightPx, author: a?.displayName ?? 'Google Maps', authorUrl: a?.uri }
    }),
  )
  return shots.flatMap((s) => (s.status === 'fulfilled' ? [s.value] : []))
}
