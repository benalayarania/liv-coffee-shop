'use server'
import { z } from 'zod'
import { limited } from '@/lib/rate-limit'

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(200),
  message: z.string().trim().min(10).max(3000),
})
export type Field = 'name' | 'email' | 'message'
export type ContactState = {
  status: 'idle' | 'sent' | 'invalid' | 'unconfigured' | 'limited' | 'failed'
  fields?: Field[]
  values?: Record<Field, string>
}

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const text = (k: string) => String(form.get(k) ?? '').slice(0, 4000)
  const values = { name: text('name'), email: text('email').trim(), message: text('message') }
  const parsed = schema.safeParse(values)
  if (!parsed.success) {
    return { status: 'invalid', fields: [...new Set(parsed.error.issues.map((x) => x.path[0] as Field))], values }
  }
  // Hidden field: people never fill it in, bots do. Nothing is sent, so do not claim it was.
  if (text('company')) return { status: 'failed', values }
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return { status: 'unconfigured', values }
  if (await limited('contact', 4, 10 * 60_000)) return { status: 'limited', values }
  try {
    const { name, email, message } = parsed.data
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Message du site : ${name.replace(/[\r\n]+/g, ' ')}`,
        text: `${name} <${email}>\n\n${message}`,
      }),
    })
    if (!res.ok) throw new Error(`Resend ${res.status}`)
    return { status: 'sent' }
  } catch (e) {
    console.error(e)
    return { status: 'failed', values }
  }
}
