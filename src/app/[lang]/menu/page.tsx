import { MenuExplorer } from '@/components/MenuExplorer'
import { fill } from '@/lib/i18n'
import { allItems } from '@/lib/menu'
import { pageMeta, resolve, type PageParams } from '@/lib/page'
import { localPhotos } from '@/lib/photos'

export const generateMetadata = pageMeta('menu', '/menu')

export default async function MenuPage({ params }: PageParams) {
  const { lang, t } = await resolve(params)
  const photos = Object.fromEntries((await localPhotos(['menu'])).map((p) => [p.name, p.src]))
  return (
    <section className="band page">
      <div className="wrap">
        <h1 className="title big">{t.menu.title}</h1>
        <p className="lead">{fill(t.menu.text, { n: allItems.length })}</p>
        <MenuExplorer lang={lang} t={t.menu} photos={photos} />
      </div>
    </section>
  )
}
