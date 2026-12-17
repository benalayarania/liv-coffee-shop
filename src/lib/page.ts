import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDict, type Dict } from './i18n'
import { isLocale, locales, type Locale } from './locales'
import { isDemo, site } from './site'

export type PageParams = { params: Promise<{ lang: string }> }

export async function resolve(params: PageParams['params']): Promise<{ lang: Locale; t: Dict }> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return { lang, t: getDict(lang) }
}

export const pageMeta = (key: keyof Dict['meta'], path: string) =>
  async function generateMetadata({ params }: PageParams): Promise<Metadata> {
    const { lang, t } = await resolve(params)
    const { title, desc } = t.meta[key]
    const full = `${isDemo ? 'Demo: ' : ''}${key === 'home' ? title : `${title} | ${site.name}`}`
    return {
      title: { absolute: full },
      description: desc,
      alternates: {
        canonical: `/${lang}${path}`,
        languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), 'x-default': `/fr${path}` },
      },
      openGraph: {
        type: 'website', siteName: site.name, title: full, description: desc, url: `/${lang}${path}`,
        locale: { fr: 'fr_FR', en: 'en_GB', ar: 'ar_AR' }[lang],
        images: [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: site.name }],
      },
      twitter: { card: 'summary_large_image', title: full, description: desc, images: [`/${lang}/opengraph-image`] },
    }
  }
