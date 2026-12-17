'use client'
import { useState } from 'react'
import type { Locale } from '@/lib/locales'
import { itemName, menu, price } from '@/lib/menu'
import { Drawing } from './Art'

/** Backgrounds for drinks whose own colour would swallow the glass. */
const tints: Record<string, string> = { 'iced-matcha-berry': '#f0b3c6', 'iced-matcha-mango': '#fbd98a', 'berry-tonic': '#dd7d9b' }
const pick = ['iced-matcha-berry', 'ube-latte', 'golden-latte', 'blue-iced-latte', 'rosea-latte', 'iced-matcha-mango', 'pistachio-latte', 'black-sesame-latte', 'berry-tonic']
const pool = menu.filter((m) => m.id.startsWith('signature')).flatMap((m) => m.items)
const drinks = pick.map((id) => pool.find((x) => x.id === id)!)

export function ColorChart({ lang, label }: { lang: Locale; label: string }) {
  const [on, setOn] = useState(0)
  return (
    <div className="chart" role="group" aria-label={label}>
      {drinks.map((d, n) => {
        const tint = tints[d.id] ?? (d.kind === 'glass' ? d.colors[1] : d.colors[0])
        return (
          <button key={d.id} type="button" aria-pressed={on === n} onClick={() => setOn(n)} style={{ background: tint }}>
            <Drawing item={{ ...d, id: `chart-${d.id}` }} />
            <span className="chart-name">{itemName(d, lang)}</span>
            <span className="chart-price" dir="ltr">{price(d.price!, lang)}</span>
          </button>
        )
      })}
    </div>
  )
}
