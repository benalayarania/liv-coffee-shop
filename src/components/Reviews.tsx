'use client'
import { Star } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { fill, type Dict } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import type { LiveReview, LiveReviews } from '@/lib/places'
import { links, site } from '@/lib/site'
import { useInView } from './hooks'

/** Topic counts shown by Google on the listing, 17 December 2026. */
const topics = [['matcha', 119], ['staff', 53], ['pastries', 42], ['owner', 38], ['coffee', 23], ['pistachio', 19], ['laptop', 16], ['decor', 15]] as const

function Stars({ value, label }: { value: number; label: string }) {
  return <span className="stars" role="img" aria-label={label}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} aria-hidden fill={value >= n - 0.25 ? 'currentColor' : 'none'} />)}</span>
}

function Card({ r, t }: { r: LiveReview; t: Dict['reviews'] }) {
  const [open, setOpen] = useState(false)
  const long = r.text.length > 260
  return (
    <li className="review">
      <div className="review-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {r.avatar && <img src={r.avatar} alt="" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" />}
        <div>{r.authorUrl ? <a href={r.authorUrl} target="_blank" rel="noopener noreferrer">{r.author}</a> : r.author}<small>{r.when}</small></div>
      </div>
      <Stars value={r.rating} label={fill(t.stars, { n: r.rating })} />
      <p dir="auto" data-clamp={long && !open}>{r.text}</p>
      {long && <button type="button" className="link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t.less : t.more}</button>}
    </li>
  )
}

export function Reviews({ lang, t, live }: { lang: Locale; t: Dict['reviews']; live: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, '400px', true)
  const [data, setData] = useState<LiveReviews | 'error' | null>(null)

  useEffect(() => {
    if (!live || !near) return
    const stop = new AbortController()
    fetch(`/api/google/reviews?lang=${lang}`, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setData)
      .catch(() => !stop.signal.aborted && setData('error'))
    return () => stop.abort()
  }, [live, near, lang])

  const ok = data && data !== 'error' ? data : null
  const rating = ok?.rating ?? site.google.rating
  const count = ok?.count ?? site.google.count
  const num = (n: number) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB').replace(/\u202f/g, '\u00a0')

  return (
    <div className="reviews" ref={ref}>
      <div className="score">
        <p className="score-n"><span dir="ltr">{lang === 'fr' ? rating.toFixed(1).replace('.', ',') : rating.toFixed(1)}</span><small>{t.outOf}</small></p>
        <Stars value={rating} label={fill(t.stars, { n: rating })} />
        <p>{fill(t.count, { n: num(count) })}</p>
        <p className="quiet">{ok ? t.live : t.asOf}</p>
        <div className="actions">
          <a className="btn" href={links.reviews} target="_blank" rel="noopener noreferrer">{t.all}</a>
          <a className="btn ghost" href={links.writeReview} target="_blank" rel="noopener noreferrer">{t.write}</a>
        </div>
      </div>
      <div>
        {live && !data && <p className="quiet" role="status">{t.loading}</p>}
        {data === 'error' && <p className="quiet" role="status">{t.error}</p>}
        {ok?.reviews.length ? (
          <ul className="review-list" tabIndex={0} aria-label={t.title}>{ok.reviews.map((r) => <Card key={r.id} r={r} t={t} />)}</ul>
        ) : (
          <>
            <h3>{t.topics}</h3>
            <ul className="topics">
              {topics.map(([k, n]) => (
                <li key={k} style={{ '--w': `${(n / topics[0][1]) * 100}%` } as CSSProperties}><span>{t.words[k]}</span><small>{fill(t.mentions, { n })}</small></li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
