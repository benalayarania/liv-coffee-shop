import { scenes } from '@/components/Art'
import { GooglePhotos, InstagramWall, Masonry, type Shot } from '@/components/Gallery'
import { pageMeta, resolve, type PageParams } from '@/lib/page'
import { instagramPhotos, localPhotos } from '@/lib/photos'
import { placesEnabled } from '@/lib/places'
import { links, site } from '@/lib/site'

export const generateMetadata = pageMeta('gallery', '/gallery')

export default async function GalleryPage({ params }: PageParams) {
  const { t } = await resolve(params)
  const g = t.gallery
  const posts: Shot[] = (await instagramPhotos(t)).filter((p) => p.name !== 'emblem').map((p) => ({ kind: 'photo', ...p }))
  const own: Shot[] = (await localPhotos()).map((p) => ({ kind: 'photo', src: p.src, width: p.width, height: p.height, alt: `${site.name}, ${p.name.replace(/[-_]+/g, ' ')}` }))
  const drawn: Shot[] = scenes.map((id) => ({ kind: 'scene', id }))
  return (
    <>
      <section className="band page">
        <div className="wrap">
          <h1 className="title big">{g.title}</h1>
          <p className="lead">{own.length && !posts.length ? g.own : g.text}</p>
          {own.length + posts.length > 0 && <Masonry shots={[...own, ...posts]} t={g} />}
          {posts.length === 0 && <InstagramWall t={g} />}
          <p><a className="more" href={links.place} target="_blank" rel="noopener noreferrer">{g.onMaps}</a></p>
        </div>
      </section>
      {placesEnabled && (
        <section className="band walnut"><div className="wrap"><h2 className="title">{g.google}</h2><GooglePhotos t={g} /></div></section>
      )}
      {own.length + posts.length === 0 && (
        <section className="band stone">
          <div className="wrap"><h2 className="title">{g.drawn}</h2><p className="lead">{g.drawnText}</p><Masonry shots={drawn} t={g} /></div>
        </section>
      )}
    </>
  )
}
