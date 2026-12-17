import { ContactSection, VisitSection } from '@/components/Sections'
import { pageMeta, resolve, type PageParams } from '@/lib/page'

export const generateMetadata = pageMeta('visit', '/visit')

export default async function Visit({ params }: PageParams) {
  const { lang, t } = await resolve(params)
  return (
    <>
      <VisitSection lang={lang} t={t} page />
      <ContactSection t={t.contact} />
    </>
  )
}
