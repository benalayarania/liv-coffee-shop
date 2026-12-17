'use client'
import { Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'
import { fill, type Dict } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { itemName, menu, price, type CategoryId, type Item } from '@/lib/menu'
import { Drawing } from './Art'
import { useReducedMotionPref } from './hooks'

type T = Dict['menu']
/** Signature drinks first: they are what the house is known for. */
const order: CategoryId[] = ['signatureCold', 'signatureHot', 'hot', 'cold', 'tea', 'pastry', 'takeaway']
const sections = order.map((id) => menu.find((m) => m.id === id)!)
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function MenuRow({ item, lang, t, photo }: { item: Item; lang: Locale; t: T; photo?: string }) {
  const name = itemName(item, lang)
  return (
    <li className="row">
      <span className="row-pic">{photo ? <Image src={photo} alt="" width={160} height={160} /> : <Drawing item={item} />}</span>
      <span className="row-main">
        <span className="row-name">{name}</span>
        {name !== item.name && <span className="row-sub" lang="fr" dir="ltr">{item.name}</span>}
        {(item.popular || item.glutenFree || item.vegan) && (
          <span className="tags">
            {item.popular && <span className="tag hot">{t.popularTag}</span>}
            {item.vegan && <span className="tag">{t.vegan}</span>}
            {item.glutenFree && <span className="tag">{t.gf}</span>}
          </span>
        )}
      </span>
      {item.price === null ? <span className="row-ask">{t.ask}</span> : <span className="row-price" dir="ltr">{price(item.price, lang)}</span>}
    </li>
  )
}

export function MenuExplorer({ lang, t, photos }: { lang: Locale; t: T; photos: Record<string, string> }) {
  const [cat, setCat] = useState<CategoryId>(order[0])
  const [q, setQ] = useState('')
  const [gf, setGf] = useState(false)
  const still = useReducedMotionPref()
  const needle = plain(q.trim())
  const wide = Boolean(needle) || gf
  const groups = sections
    .filter((m) => wide || m.id === cat)
    .map((m) => ({ ...m, items: m.items.filter((x) => (!gf || x.glutenFree) && (!needle || plain(`${x.name} ${x.en ?? ''} ${x.ar}`).includes(needle))) }))
    .filter((m) => m.items.length)

  return (
    <div className="explorer">
      <div className="explorer-tools">
        <label className="search">
          <Search size={18} aria-hidden />
          <span className="sr">{t.search}</span>
          <input id="menu-search" type="search" value={q} placeholder={t.search} onChange={(e) => setQ(e.target.value)} />
          {q && <button type="button" aria-label={t.clear} onClick={() => setQ('')}><X size={18} aria-hidden /></button>}
        </label>
        <label className="check"><input id="menu-gf" type="checkbox" checked={gf} onChange={(e) => setGf(e.target.checked)} />{t.filter}</label>
      </div>
      <div className="cats" role="group" aria-label={t.cats}>
        {sections.map((m) => (
          <button key={m.id} type="button" aria-pressed={!wide && cat === m.id} onClick={() => { setCat(m.id); setQ(''); setGf(false) }}>{t.categories[m.id]}</button>
        ))}
      </div>
      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={wide ? 'filtered' : cat} initial={{ opacity: 0, y: still ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {groups.map((m) => (
              <section key={m.id} className="group">
                <h2>{t.categories[m.id]}</h2>
                <ul className="rows">{m.items.map((x) => <MenuRow key={x.id} item={x} lang={lang} t={t} photo={photos[x.id]} />)}</ul>
              </section>
            ))}
            {!groups.length && <p className="empty">{fill(t.none, { q: q.trim() })}</p>}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="note">{t.note}</p>
    </div>
  )
}
