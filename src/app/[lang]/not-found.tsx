'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { CupTop } from '@/components/Art'
import { getDict } from '@/lib/i18n'
import { defaultLocale, isLocale } from '@/lib/locales'

export default function NotFound() {
  const { lang } = useParams<{ lang: string }>()
  const l = isLocale(lang ?? '') ? (lang as 'fr') : defaultLocale
  const t = getDict(l).notFound
  return (
    <section className="band page lost">
      <div className="wrap">
        <CupTop colors={['#f5ebdd', '#f5ebdd']} />
        <h1 className="title big">{t.title}</h1>
        <p className="lead">{t.text}</p>
        <Link className="btn" href={`/${l}`}>{t.back}</Link>
      </div>
    </section>
  )
}
