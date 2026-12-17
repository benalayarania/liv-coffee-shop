import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { locales } from '@/lib/locales'
import { site } from '@/lib/site'

export const alt = site.name
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const generateStaticParams = () => locales.map((lang) => ({ lang }))

export default async function OgImage() {
  const font = await readFile(path.join(process.cwd(), 'src/assets/oranienbaum.woff'))
  const cup = (color: string, left: number, top: number) => (
    <div style={{ position: 'absolute', left, top, width: 330, height: 330, borderRadius: 330, background: '#f3eadc', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 40px rgba(42,26,17,.3)' }}>
      <div style={{ width: 268, height: 268, borderRadius: 268, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="190" height="190" viewBox="-40 -40 80 80"><path fill="#f5ebdd" d="M0 30C-5 22-24 18-24 4-24-6-12-8-8-2-12-14-4-20 0-12 4-20 12-14 8-2 12-8 24-6 24 4 24 18 5 22 0 30Z" /></svg>
      </div>
    </div>
  )
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#a9bf6e', color: '#2a1a11', fontFamily: 'Oranienbaum', position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 80 }}>
          <div style={{ fontSize: 210, lineHeight: 1 }}>LIV</div>
          <div style={{ fontSize: 76 }}>Coffee Shop</div>
          <div style={{ fontSize: 34, marginTop: 28 }}>44 boulevard Henri IV, Paris 4e</div>
        </div>
        {cup('#b79ad0', 620, 60)}
        {cup('#e9b44c', 860, 260)}
      </div>
    ),
    { ...size, fonts: [{ name: 'Oranienbaum', data: font, style: 'normal', weight: 400 }] },
  )
}
