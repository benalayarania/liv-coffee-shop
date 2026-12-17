import 'server-only'
import { headers } from 'next/headers'

/** Best-effort, per server instance. Use Vercel Firewall rules for a hard limit. */
const hits = new Map<string, { n: number; until: number }>()

export async function limited(bucket: string, max: number, windowMs: number) {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  const key = `${bucket}:${ip}`
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k)
  const hit = hits.get(key)
  if (!hit || hit.until < now) {
    hits.set(key, { n: 1, until: now + windowMs })
    return false
  }
  return ++hit.n > max
}
