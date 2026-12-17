/**
 * Business facts. Read from the Google Maps listing and the café's verified
 * Instagram profile on 17 December 2026. `null` = not published anywhere we
 * could verify: the matching button is simply not rendered.
 * Opening month: specialtycoffee.paris only.
 * Legal name: French company register (SIREN 931926588).
 */
/** Static export (GitHub Pages), without a server: see scripts/static.mjs. */
export const isStatic = process.env.NEXT_PUBLIC_STATIC === '1'
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const site = {
  name: 'LIV Coffee Shop',
  legalName: 'LIV SPECIALTY COFFEE',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  address: { street: '44 boulevard Henri IV', postalCode: '75004', city: 'Paris', country: 'FR' },
  geo: { lat: 48.8524232, lng: 2.3674471 },
  placeId: 'ChIJzZH35Nlz5kcRf_1_eB592EQ',
  phone: process.env.NEXT_PUBLIC_PHONE || null, // set it in .env.local
  whatsapp: null as string | null, // digits only, e.g. '33612345678'
  email: null as string | null,
  instagram: 'https://www.instagram.com/liv.coffeeshop/',
  instagramHandle: '@liv.coffeeshop',
  instagramMessage: 'https://ig.me/m/liv.coffeeshop',
  /** Index 0 = Sunday, like Date.getDay(). Minutes since midnight, Paris time. */
  hours: [
    [480, 1140],
    [480, 1110],
    [480, 1110],
    [480, 1110],
    [480, 1110],
    [480, 1110],
    [480, 1140],
  ] as [number, number][],
  google: { rating: 4.9, count: 1602, asOf: '2026-12-17' },
}

const q = encodeURIComponent('LIV Coffee Shop, 44 boulevard Henri IV, 75004 Paris')
export const links = {
  place: `https://www.google.com/maps/search/?api=1&query=${q}&query_place_id=${site.placeId}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${q}&destination_place_id=${site.placeId}`,
  reviews: `https://www.google.com/maps/place/LIV+Coffee+Shop/@${site.geo.lat},${site.geo.lng},17z/data=!4m8!3m7!1s0x47e673d9e4f791cd:0x44d87d1e787ffd7f!8m2!3d${site.geo.lat}!4d${site.geo.lng}!9m1!1b1!16s%2Fg%2F11m59yzc82`,
  writeReview: `https://search.google.com/local/writereview?placeid=${site.placeId}`,
}
export const mapEmbed = (lang: string) =>
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625!2d${site.geo.lng}!3d${site.geo.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e673d9e4f791cd%3A0x44d87d1e787ffd7f!2sLIV%20Coffee%20Shop!5e0!3m2!1s${lang}!2sfr`

/** Public posts from the café's own account, shown with Instagram's official embed. */
export const instagramPosts = [
  { id: 'DcV8Pf9Cc7L', key: 'storefront' },
  { id: 'Dg0T0Fnghxn', key: 'cupping' },
  { id: 'Ddvn7R2qCFD', key: 'croissants' },
  { id: 'DcTgPESAkT2', key: 'window' },
  { id: 'Dg4Xcr1i6ZT', key: 'reading' },
  { id: 'DfevoWJAivT', key: 'goldencup' },
] as const

export const formatTime = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
