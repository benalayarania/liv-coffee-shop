import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Rosette, Scene } from '@/components/Art'
import { ColorChart } from '@/components/ColorChart'
import { InstagramWall, Masonry } from '@/components/Gallery'
import { Hero } from '@/components/Hero'
import { MenuRow } from '@/components/MenuExplorer'
import { Parallax, Reveal } from '@/components/Motion'
import { Reviews } from '@/components/Reviews'
import { ContactSection, VisitSection } from '@/components/Sections'
import { allItems } from '@/lib/menu'
import { pageMeta, resolve, type PageParams } from '@/lib/page'
import { instagramPhotos, localPhotos } from '@/lib/photos'
import { placesEnabled } from '@/lib/places'

export const generateMetadata = pageMeta('home', '')

export default async function Home({ params }: PageParams) {
  const { lang, t } = await resolve(params)
  const posts = await instagramPhotos(t)
  const [own] = await localPhotos(['hero', 'interior'])
  const room = own ? { ...own, alt: t.gallery.scenes.bar } : posts.find((p) => p.name === 'photo-01')
  const strip = posts.filter((p) => ['photo-03', 'photo-04', 'photo-06'].includes(p.name))
  const menuPhotos = Object.fromEntries((await localPhotos(['menu'])).map((p) => [p.name, p.src]))
  return (
    <>
      <Hero lang={lang} t={t.hero} />

      <section className="band story">
        <div className="wrap story-grid">
          <Reveal className="story-copy">
            <h2 className="title">{t.story.title}</h2>
            <p className="lead">{t.story.lead}</p>
            <p>{t.story.room}</p>
            <Link className="more" href={`/${lang}/about`}>{t.story.more}<ArrowRight size={18} className="flip" aria-hidden /></Link>
          </Reveal>
          <figure className="story-pic">
            <Parallax still={!!room}>
              {room ? <Image src={room.src} width={room.width} height={room.height} alt={room.alt} sizes="(min-width: 900px) 560px, 100vw" /> : <Scene id="bar" />}
            </Parallax>
            {!room && <figcaption>{t.gallery.illustration} · {t.gallery.scenes.bar}</figcaption>}
          </figure>
        </div>
      </section>

      <section className="special">
        <div className="wrap special-head">
          <h2 className="title">{t.special.title}</h2>
          <p className="lead">{t.special.text}</p>
        </div>
        <ColorChart lang={lang} label={t.special.title} />
      </section>

      <section className="band popular">
        <div className="wrap popular-grid">
          <Reveal>
            <h2 className="title">{t.menu.popular}</h2>
            <p className="lead">{t.menu.popularText}</p>
            <Link className="btn" href={`/${lang}/menu`}>{t.menu.full}</Link>
          </Reveal>
          <ul className="rows single">
            {allItems.filter((x) => x.popular).map((x) => <MenuRow key={x.id} item={{ ...x, popular: false }} lang={lang} t={t.menu} photo={menuPhotos[x.id]} />)}
          </ul>
        </div>
      </section>

      <section className="band walnut">
        <div className="walnut-art" aria-hidden="true"><Rosette petals={16} flat /></div>
        <div className="wrap">
          <h2 className="title">{t.reviews.title}</h2>
          <Reviews lang={lang} t={t.reviews} live={placesEnabled} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head-row">
            <div><h2 className="title">{t.gallery.title}</h2><p className="lead">{t.gallery.text}</p></div>
            <Link className="more" href={`/${lang}/gallery`}>{t.gallery.all}<ArrowRight size={18} className="flip" aria-hidden /></Link>
          </div>
          {strip.length ? <Masonry shots={strip.map((p) => ({ kind: 'photo', ...p }))} t={t.gallery} /> : <InstagramWall t={t.gallery} count={3} />}
        </div>
      </section>

      <VisitSection lang={lang} t={t} />
      <ContactSection t={t.contact} />
    </>
  )
}
