'use client'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Dict } from '@/lib/i18n'
import { localeNames, locales, type Locale } from '@/lib/locales'
import type { Logo } from '@/lib/photos'
import { basePath, site } from '@/lib/site'

const short: Record<Locale, string> = { fr: 'FR', en: 'EN', ar: 'ع' }

export function Header({ lang, t, logo }: { lang: Locale; t: Dict['nav']; logo: Logo | null }) {
  const path = usePathname().replace(/\/$/, '')
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const rest = path.replace(/^\/(fr|en|ar)(?=\/|$)/, '')
  const items = [['/menu', t.menu], ['/about', t.about], ['/gallery', t.gallery], ['/visit', t.visit]] as const

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 900px)')
    const shut = () => setOpen(false)
    document.addEventListener('keydown', key)
    wide.addEventListener('change', shut)
    return () => {
      document.removeEventListener('keydown', key)
      wide.removeEventListener('change', shut)
    }
  }, [open])

  return (
    <header className="top" data-open={open}>
      <div className="wrap top-row">
        <Link href={`/${lang}`} className="brand" dir="ltr" aria-label={`${site.name}, ${t.home}`} onClick={() => setOpen(false)}>
          {logo ? <Image src={logo.src} width={logo.width} height={logo.height} alt="" unoptimized /> : <>LIV <span>Coffee Shop</span></>}
        </Link>
        <button ref={toggle} type="button" className="burger" aria-expanded={open} aria-controls="site-nav" aria-label={open ? t.close : t.open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <div className="top-nav" id="site-nav">
          <nav aria-label={t.main}>
            {items.map(([href, label]) => (
              <Link key={href} href={`/${lang}${href}`} aria-current={rest === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </nav>
          <div className="langs" role="group" aria-label={t.language}>
            {locales.map((l) => (
              <a key={l} href={`${basePath}/${l}${rest}`} hrefLang={l} lang={l} aria-label={localeNames[l]} aria-current={l === lang ? 'true' : undefined}>{short[l]}</a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
