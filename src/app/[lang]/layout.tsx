import type { Metadata, Viewport } from 'next'
import { Albert_Sans, IBM_Plex_Sans_Arabic, Markazi_Text, Oranienbaum } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Header } from '@/components/Header'
import { SmoothScroll } from '@/components/Motion'
import { Footer } from '@/components/Sections'
import { getDict } from '@/lib/i18n'
import { isLocale, locales } from '@/lib/locales'
import { localLogo } from '@/lib/photos'
import { formatTime, isDemo, links, site } from '@/lib/site'
import '../globals.css'

const display = Oranienbaum({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--f-display' })
const body = Albert_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-body' })
const displayAr = Markazi_Text({ subsets: ['arabic'], variable: '--f-display-ar', preload: false })
const bodyAr = IBM_Plex_Sans_Arabic({ weight: ['400', '600'], subsets: ['arabic'], variable: '--f-body-ar', preload: false })

export const generateStaticParams = () => locales.map((lang) => ({ lang }))
export const viewport: Viewport = { themeColor: '#a9bf6e' }
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...(isDemo && { robots: { index: false, follow: false } }),
  title: { template: `%s | ${site.name}`, default: site.name },
}

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = getDict(lang)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    '@id': `${site.url}/#cafe`,
    name: site.name,
    legalName: site.legalName,
    description: t.meta.home.desc,
    url: `${site.url}/${lang}`,
    image: `${site.url}/${lang}/opengraph-image`,
    address: { '@type': 'PostalAddress', streetAddress: site.address.street, postalCode: site.address.postalCode, addressLocality: site.address.city, addressCountry: site.address.country },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: links.place,
    hasMenu: `${site.url}/${lang}/menu`,
    priceRange: '€',
    servesCuisine: 'Coffee',
    sameAs: [site.instagram],
    ...(site.phone && { telephone: site.phone }),
    ...(site.email && { email: site.email }),
    openingHoursSpecification: site.hours.map(([opens, closes], d) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days[d], opens: formatTime(opens), closes: formatTime(closes) })),
  }
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className={`${display.variable} ${body.variable} ${displayAr.variable} ${bodyAr.variable}`}>
      <body>
        <a className="skip" href="#main">{t.nav.skip}</a>
        <SmoothScroll />
        {isDemo && <p className="demo">{t.demo}</p>}
        <div className="site">
        <Header lang={lang} t={t.nav} logo={await localLogo()} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer lang={lang} t={t} />
        </div>
        {!isDemo && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />}
      </body>
    </html>
  )
}
