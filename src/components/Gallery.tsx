'use client'
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { Dict } from '@/lib/i18n'
import type { LivePhoto } from '@/lib/places'
import { instagramPosts, links } from '@/lib/site'
import { Scene, type SceneId } from './Art'

type T = Dict['gallery']
export type Shot =
  | { kind: 'scene'; id: SceneId }
  | { kind: 'photo'; src: string; width: number; height: number; alt: string }
  | ({ kind: 'google' } & LivePhoto)

function Picture({ shot, t, full }: { shot: Shot; t: T; full?: boolean }) {
  if (shot.kind === 'scene') return <Scene id={shot.id} />
  if (shot.kind === 'photo') return <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={full ? '100vw' : '(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw'} />
  // Google photo links expire and may not be cached, so they bypass the image optimiser.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={shot.src} width={shot.width} height={shot.height} alt={`${t.photoBy} ${shot.author}`} loading="lazy" referrerPolicy="no-referrer" />
}
const caption = (s: Shot, t: T) => (s.kind === 'scene' ? `${t.illustration} · ${t.scenes[s.id]}` : s.kind === 'google' ? `${t.photoBy} ${s.author}` : s.alt)

export function Masonry({ shots, t }: { shots: Shot[]; t: T }) {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shot = at === null ? null : shots[at]
  const go = (step: number) => setAt((v) => (v === null ? v : (v + step + shots.length) % shots.length))

  useEffect(() => {
    const d = dialog.current!
    if (at !== null && !d.open) d.showModal()
    if (at === null && d.open) d.close()
  }, [at])

  return (
    <>
      <ul className="masonry">
        {shots.map((s, n) => (
          <li key={s.kind === 'scene' ? s.id : s.src} data-kind={s.kind}>
            <button type="button" onClick={() => setAt(n)} aria-label={`${t.enlarge}: ${caption(s, t)}`}>
              <span className="frame"><Picture shot={s} t={t} /></span>
              <span className="cap">{caption(s, t)}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog} className="lightbox" aria-label={t.title} data-lenis-prevent
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && setAt(null)}
        onKeyDown={(e) => {
          const forward = document.documentElement.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') go(e.key === forward ? 1 : -1)
        }}
      >
        {shot && (
          <figure>
            <div className="lightbox-pic" key={at} data-kind={shot.kind}><Picture shot={shot} t={t} full /></div>
            <figcaption aria-live="polite">
              {shot.kind === 'google' && shot.authorUrl ? <a href={shot.authorUrl} target="_blank" rel="noopener noreferrer">{caption(shot, t)}</a> : caption(shot, t)}
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button type="button" onClick={() => go(-1)} aria-label={t.prev}><ArrowLeft className="flip" aria-hidden /></button>
          <button type="button" onClick={() => go(1)} aria-label={t.next}><ArrowRight className="flip" aria-hidden /></button>
          <button type="button" onClick={() => setAt(null)} aria-label={t.close}><X aria-hidden /></button>
        </div>
      </dialog>
    </>
  )
}


/** Official Instagram embeds. Nothing is requested from Instagram before the visitor agrees. */
export function InstagramWall({ t, count = 6 }: { t: T; count?: number }) {
  const [on, setOn] = useState(false)
  const posts = instagramPosts.slice(0, count)
  return (
    <div className="insta">
      {!on && (
        <div className="consent">
          <button type="button" className="btn" onClick={() => setOn(true)}>{t.load}</button>
          <p>{t.consent}</p>
        </div>
      )}
      <ul className="posts" data-on={on}>
        {posts.map((p) => (
          <li key={p.id}>
            {on && <iframe src={`https://www.instagram.com/p/${p.id}/embed/`} title={t.posts[p.key]} loading="lazy" scrolling="no" />}
            <a href={`https://www.instagram.com/p/${p.id}/`} target="_blank" rel="noopener noreferrer">
              <span>{t.posts[p.key]}</span>
              <small>{t.onInstagram}<ExternalLink size={14} aria-hidden /></small>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function GooglePhotos({ t }: { t: T }) {
  const [state, setState] = useState<'idle' | 'loading' | 'error' | LivePhoto[]>('idle')
  const load = async () => {
    setState('loading')
    try {
      const r = await fetch('/api/google/photos')
      if (!r.ok) throw new Error(String(r.status))
      setState(await r.json())
    } catch {
      setState('error')
    }
  }
  if (Array.isArray(state) && state.length) return <Masonry shots={state.map((p) => ({ kind: 'google', ...p }))} t={t} />
  return (
    <div className="consent">
      <button type="button" className="btn" onClick={load} disabled={state === 'loading'} aria-busy={state === 'loading'}>{t.loadGoogle}</button>
      {(state === 'error' || Array.isArray(state)) && <p role="alert">{t.error} <a href={links.place} target="_blank" rel="noopener noreferrer">{t.onMaps}</a></p>}
    </div>
  )
}
