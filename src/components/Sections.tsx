import { Camera, MapPin, Mail, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import { contactReady } from '@/lib/env'
import type { Dict } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { formatTime, isDemo, links, site } from '@/lib/site'
import { Rosette } from './Art'
import { Reveal } from './Motion'
import { ContactForm, CopyCoords, Hours, MapFrame } from './Visit'

export function ContactLinks({ t }: { t: Dict['contact'] }) {
  return (
    <ul className="contacts">
      <li><a className="btn" href={site.instagramMessage} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden />{t.message}</a></li>
      <li><a className="btn ghost" href={site.instagram} target="_blank" rel="noopener noreferrer"><Camera size={18} aria-hidden />{t.follow} <bdi dir="ltr">{site.instagramHandle}</bdi></a></li>
      {site.phone && <li><a className="btn ghost" href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={18} aria-hidden />{t.phone} <bdi dir="ltr">{site.phone}</bdi></a></li>}
      {site.whatsapp && <li><a className="btn ghost" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden />{t.whatsapp}</a></li>}
      {site.email && <li><a className="btn ghost" href={`mailto:${site.email}`}><Mail size={18} aria-hidden />{t.email} <bdi dir="ltr">{site.email}</bdi></a></li>}
    </ul>
  )
}

export function VisitSection({ lang, t, page }: { lang: Locale; t: Dict; page?: boolean }) {
  const v = t.visit
  const H = page ? 'h1' : 'h2'
  return (
    <section className="band visit" id="visit">
      <div className="wrap">
        <div className="visit-grid">
          <div>
            <H className="title">{v.title}</H>
            <p className="lead">{v.near}</p>
            <dl className="facts">
              <dt>{v.address}</dt>
              <dd><address dir="ltr">{site.address.street}<br />{site.address.postalCode} {site.address.city}, France</address></dd>
              <dt>{v.coords}</dt>
              <dd><CopyCoords t={v} /></dd>
            </dl>
            <div className="actions">
              <a className="btn" href={links.directions} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden />{v.directions}</a>
              <a className="btn ghost" href={links.place} target="_blank" rel="noopener noreferrer">{v.maps}</a>
            </div>
          </div>
          <div>
            <h2 className="sub">{v.hours}</h2>
            <Hours t={v} />
          </div>
        </div>
        <MapFrame lang={lang} t={v} />
        {page && (
          <Reveal className="services">
            <h2 className="sub">{v.services}</h2>
            <ul>{v.serviceList.map((s) => <li key={s}>{s}</li>)}</ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export function ContactSection({ t }: { t: Dict['contact'] }) {
  return (
    <section className="band contact" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <h2 className="title">{t.title}</h2>
          <p className="lead">{t.text}</p>
          <ContactLinks t={t} />
        </Reveal>
        {!isDemo && <ContactForm t={t} ready={contactReady} />}
      </div>
    </section>
  )
}

export function Footer({ lang, t }: { lang: Locale; t: Dict }) {
  const span = (d: number) => `${formatTime(site.hours[d][0])} – ${formatTime(site.hours[d][1])}`
  return (
    <footer className="foot">
      <div className="foot-art" aria-hidden="true"><Rosette petals={16} flat /></div>
      <div className="wrap">
        <p className="foot-brand" dir="ltr">LIV Coffee Shop</p>
        <div className="foot-grid">
          <address><span dir="ltr">{site.address.street}<br />{site.address.postalCode} {site.address.city}</span><br /><a href={links.directions} target="_blank" rel="noopener noreferrer">{t.visit.directions}</a></address>
          <div><h2>{t.footer.hours}</h2><p>{t.footer.week}<br /><bdi dir="ltr">{span(1)}</bdi></p><p>{t.footer.weekend}<br /><bdi dir="ltr">{span(6)}</bdi></p></div>
          <nav aria-label={t.nav.main}>
            {([['', t.nav.home], ['/menu', t.nav.menu], ['/about', t.nav.about], ['/gallery', t.nav.gallery], ['/visit', t.nav.visit]] as const).map(([h, l]) => <Link key={h} href={`/${lang}${h}`}>{l}</Link>)}
          </nav>
          <div className="foot-social">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram <bdi dir="ltr">{site.instagramHandle}</bdi></a>
            <a href={links.place} target="_blank" rel="noopener noreferrer">Google Maps</a>
            {site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`}><bdi dir="ltr">{site.phone}</bdi></a>}
          </div>
        </div>
        <p className="legal">{isDemo ? t.demo : <><bdi dir="ltr">© {new Date().getFullYear()} {site.name}.</bdi> {t.footer.rights}</>}</p>
      </div>
    </footer>
  )
}
