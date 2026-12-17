import type { MetadataRoute } from 'next'
import { locales } from '@/lib/locales'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/menu', '/about', '/gallery', '/visit'].flatMap((p) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${p}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}${p}`])) },
    })),
  )
}
