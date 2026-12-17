'use client'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import { getDict } from '@/lib/i18n'
import { defaultLocale, isLocale } from '@/lib/locales'

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  const { lang } = useParams<{ lang: string }>()
  const t = getDict(isLocale(lang ?? '') ? (lang as 'fr') : defaultLocale).error
  useEffect(() => console.error(error), [error])
  return (
    <section className="band page lost">
      <div className="wrap">
        <h1 className="title big">{t.title}</h1>
        <p className="lead">{t.text}</p>
        <button type="button" className="btn" onClick={reset}>{t.retry}</button>
      </div>
    </section>
  )
}
