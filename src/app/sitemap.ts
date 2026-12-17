import type { MetadataRoute } from 'next'
import { locales } from '@/lib/locales'
import { isStatic, site } from '@/lib/site'

export const dynamic = 'force-static'
const end = isStatic ? '/' : ''

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/menu', '/about', '/gallery', '/visit'].flatMap((p) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${p}${end}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}${p}${end}`])) },
    })),
  )
}
