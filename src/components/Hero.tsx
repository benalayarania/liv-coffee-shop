'use client'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Component, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { fill, type Dict } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { heroDrinks, itemName, price } from '@/lib/menu'
import { links, site } from '@/lib/site'
import { CupTop, Rosette } from './Art'
import { useInView, useReducedMotionPref } from './hooks'

const Cup3D = dynamic(() => import('./Cup3D'), { ssr: false })

/** If WebGL is missing or fails, the drawn cup underneath simply stays. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function canRender3D() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return false
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

export function Hero({ lang, t }: { lang: Locale; t: Dict['hero'] }) {
  const [index, setIndex] = useState(0)
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const still = useReducedMotionPref()
  const stage = useRef<HTMLDivElement>(null)
  const active = useInView(stage)
  const drink = heroDrinks[index]

  useEffect(() => {
    if (!canRender3D()) return
    const id = window.setTimeout(() => setLoad(true), 300)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <section className="hero" style={{ '--drink': drink.colors[0] } as CSSProperties}>
      <div className="hero-ceiling" aria-hidden="true">
        {[['46%', '-14%', 430, 16], ['84%', '22%', 300, 12], ['6%', '-16%', 260, 10], ['30%', '58%', 210, 8], ['-6%', '62%', 330, 14], ['72%', '76%', 240, 10]].map(([x, y, s, p]) => (
          <div key={`${x}${y}`} style={{ insetInlineStart: x, top: y, width: s, height: s }}><Rosette petals={p as number} /></div>
        ))}
      </div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            <span className="sr">{site.name}. </span>
            <span className="hero-title">{t.title}</span>
          </h1>
          <p>{t.text}</p>
          <div className="actions">
            <Link className="btn" href={`/${lang}/menu`}>{t.menu}</Link>
            <Link className="btn ghost" href={`/${lang}/about`}>{t.story}</Link>
            <a className="btn text" href={links.place} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden />{t.map}</a>
          </div>
        </div>

        <div className="hero-stage" ref={stage} role="img" aria-label={fill(t.cup, { name: itemName(drink, lang) })}>
          <div className="hero-fallback" data-hidden={ready}><CupTop colors={drink.colors} /></div>
          {load && (
            <Quiet>
              <div className="hero-canvas" data-ready={ready}>
                <Cup3D colors={drink.colors} active={active} still={still} onReady={() => setReady(true)} />
              </div>
            </Quiet>
          )}
        </div>
      </div>

      <div className="wrap picker">
        <div className="picker-now" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={drink.id} initial={{ opacity: 0, y: still ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: still ? 0 : -12 }} transition={{ duration: 0.22 }}>
              <strong>{itemName(drink, lang)}</strong> <span dir="ltr">{price(drink.price!, lang)}</span>
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="picker-row" role="group" aria-label={t.pick}>
          {heroDrinks.map((d, n) => (
            <button key={d.id} type="button" aria-pressed={n === index} aria-label={itemName(d, lang)} title={itemName(d, lang)} onClick={() => setIndex(n)}>
              <CupTop colors={d.colors} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
