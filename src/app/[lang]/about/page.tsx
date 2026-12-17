import Image from 'next/image'
import Link from 'next/link'
import { Scene, type SceneId } from '@/components/Art'
import { Parallax, Reveal } from '@/components/Motion'
import { pageMeta, resolve, type PageParams } from '@/lib/page'
import { instagramPhotos, localPhotos, type PostId } from '@/lib/photos'

export const generateMetadata = pageMeta('about', '/about')

export default async function About({ params }: PageParams) {
  const { lang, t } = await resolve(params)
  const photos = await localPhotos(['interior', 'drinks'])
  const posts = await instagramPhotos(t)
  const emblem = posts.find((p) => p.name === 'emblem')
  const pics: { scene: SceneId; folder: string; n: number; post: PostId }[] = [
    { scene: 'ceiling', folder: 'interior', n: 0, post: 'photo-02' },
    { scene: 'tray', folder: 'drinks', n: 0, post: 'photo-04' },
    { scene: 'window', folder: 'interior', n: 1, post: 'photo-05' },
  ]
  const pic = ({ scene, folder, n, post }: (typeof pics)[number]) => {
    const own = photos.filter((x) => x.folder === folder)[n]
    const p = own ? { ...own, alt: t.gallery.scenes[scene] } : posts.find((x) => x.name === post)
    return (
      <figure>
        <Parallax still={!!p}>{p ? <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(min-width: 900px) 560px, 100vw" /> : <Scene id={scene} />}</Parallax>
        {!p && <figcaption>{t.gallery.illustration} · {t.gallery.scenes[scene]}</figcaption>}
      </figure>
    )
  }
  return (
    <>
      <section className="band page about-top">
        <div className="wrap">
          <h1 className="title big">{t.story.title}</h1>
          <p className="lead">{t.story.lead}</p>
        </div>
      </section>
      <section className="about-row"><div className="wrap">{pic(pics[0])}<Reveal><p>{t.story.room}</p></Reveal></div></section>
      <section className="about-row turn"><div className="wrap">{pic(pics[1])}<Reveal><p>{t.story.cups}</p><Link className="btn" href={`/${lang}/menu`}>{t.hero.menu}</Link></Reveal></div></section>
      <section className="band walnut">
        <div className="wrap">
          <h2 className="title">{t.story.practical}</h2>
          <Reveal className="good" stagger>{t.story.facts.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</Reveal>
        </div>
      </section>
      <section className="about-row last"><div className="wrap">{pic(pics[2])}<Reveal>{emblem && <Image className="emblem" src={emblem.src} width={emblem.width} height={emblem.height} alt={emblem.alt} sizes="120px" />}<h2 className="title">{t.story.originTitle}</h2><p>{t.story.origin}</p><p>{t.story.crane}</p><Link className="btn" href={`/${lang}/visit`}>{t.hero.map}</Link></Reveal></div></section>
    </>
  )
}
