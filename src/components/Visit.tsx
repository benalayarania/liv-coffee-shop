'use client'
import { Check, Copy } from 'lucide-react'
import { useActionState, useEffect, useRef, useState } from 'react'
import { sendContact, type ContactState, type Field } from '@/app/[lang]/actions'
import { fill, type Dict } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { formatTime, mapEmbed, site } from '@/lib/site'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export function parisNow(date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date).map((x) => [x.type, x.value]),
  )
  return { day: weekdays.indexOf(p.weekday), minute: Number(p.hour) * 60 + Number(p.minute) }
}

/** The clock only exists in the browser, so the server renders nothing for it. */
function useParis() {
  const [now, setNow] = useState<ReturnType<typeof parisNow> | null>(null)
  useEffect(() => {
    const tick = () => setNow(parisNow())
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

export function OpenStatus({ t }: { t: Dict['visit'] }) {
  const now = useParis()
  if (!now) return <p className="status" aria-hidden="true">&nbsp;</p>
  const [from, to] = site.hours[now.day]
  const open = now.minute >= from && now.minute < to
  const later = now.minute < from
  const text = open
    ? fill(t.open, { t: formatTime(to) })
    : fill(t.closed, { d: later ? t.today : t.tomorrow, t: formatTime(site.hours[later ? now.day : (now.day + 1) % 7][0]) })
  return <p className="status" data-open={open}>{text}</p>
}

export function Hours({ t }: { t: Dict['visit'] }) {
  const now = useParis()
  return (
    <div>
      <OpenStatus t={t} />
      <table className="hours">
        <caption className="sr">{t.hours}</caption>
        <tbody>
          {[1, 2, 3, 4, 5, 6, 0].map((d) => (
            <tr key={d} aria-current={now?.day === d ? 'date' : undefined}>
              <th scope="row">{t.days[d]}</th>
              <td dir="ltr"><time>{formatTime(site.hours[d][0])}</time> – <time>{formatTime(site.hours[d][1])}</time></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="quiet">{t.hoursNote}</p>
    </div>
  )
}

export function MapFrame({ lang, t }: { lang: Locale; t: Dict['visit'] }) {
  const [on, setOn] = useState(false)
  return (
    <div className="map">
      {on ? (
        <iframe src={mapEmbed(lang)} title={t.mapTitle} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <div className="consent">
          <button type="button" className="btn" onClick={() => setOn(true)}>{t.mapLoad}</button>
          <p>{t.mapConsent}</p>
        </div>
      )}
    </div>
  )
}

export function CopyCoords({ t }: { t: Dict['visit'] }) {
  const value = `${site.geo.lat}, ${site.geo.lng}`
  const [done, setDone] = useState(false)
  return (
    <span className="coords">
      <bdi dir="ltr">{value}</bdi>
      <button
        type="button" className="link"
        onClick={() => navigator.clipboard.writeText(value).then(() => { setDone(true); window.setTimeout(() => setDone(false), 2000) }, () => {})}
      >
        {done ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}<span aria-live="polite">{done ? t.copied : t.copy}</span>
      </button>
    </span>
  )
}

export function ContactForm({ t, ready }: { t: Dict['contact']; ready: boolean }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: 'idle' })
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (state.status === 'invalid') form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus()
  }, [state])

  if (state.status === 'sent') return <p className="notice good" role="status">{t.sent}</p>
  const bad = (f: Field) => state.status === 'invalid' && Boolean(state.fields?.includes(f))
  const attrs = (f: Field) => ({ id: `contact-${f}`, name: f, defaultValue: state.values?.[f], 'aria-invalid': bad(f), 'aria-describedby': bad(f) ? `contact-${f}-error` : undefined, required: true })
  const error = (f: Field) => bad(f) && <span className="field-error" id={`contact-${f}-error`}>{t.errors[f]}</span>
  const message = { idle: null, sent: null, invalid: t.invalid, unconfigured: t.off, limited: t.limited, failed: t.failed }[state.status]

  return (
    <form ref={form} action={action} className="form" noValidate>
      {!ready && state.status === 'idle' && <p className="notice">{t.off}</p>}
      {message && <p className="notice bad" role="alert">{message}</p>}
      <div className="field"><label htmlFor="contact-name">{t.name}</label><input {...attrs('name')} autoComplete="name" maxLength={80} />{error('name')}</div>
      <div className="field"><label htmlFor="contact-email">{t.yourEmail}</label><input {...attrs('email')} type="email" dir="ltr" autoComplete="email" maxLength={200} />{error('email')}</div>
      <div className="field"><label htmlFor="contact-message">{t.body}</label><textarea {...attrs('message')} rows={5} maxLength={3000} />{error('message')}</div>
      <div className="trap" aria-hidden="true"><label htmlFor="contact-company">Company</label><input id="contact-company" name="company" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn" disabled={pending} aria-busy={pending}>{pending ? t.sending : t.send}</button>
      <p className="quiet">{t.privacy}</p>
    </form>
  )
}
