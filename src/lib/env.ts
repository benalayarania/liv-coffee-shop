import 'server-only'

/** Read at build time to show or hide the "not connected yet" notice. Rebuild after changing it. */
export const contactReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL)
