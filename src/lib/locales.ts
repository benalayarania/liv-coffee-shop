export const locales = ['fr', 'en', 'ar'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v)
export const localeNames: Record<Locale, string> = { fr: 'Français', en: 'English', ar: 'العربية' }
