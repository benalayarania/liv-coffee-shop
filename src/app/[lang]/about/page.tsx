import Image from 'next/image'
import Link from 'next/link'
import { Scene, type SceneId } from '@/components/Art'
import { Parallax, Reveal } from '@/components/Motion'
import { pageMeta, resolve, type PageParams } from '@/lib/page'
import { localPhotos } from '@/lib/photos'

export const generateMetadata = pageMeta('about', '/about')

export default async function About({ params }: PageParams) {
  const { lang, t } = await resolve(params)
  const photos = await localPhotos(['interior', 'drinks'])
  const pics: { scene: SceneId; folder: string; n: number }[] = [
    { scene: 'ceiling', folder: 'interior', n: 0 },
    { scene: 'tray', folder: 'drinks', n: 0 },
    { scene: 'window', folder: 'interior', n: 1 },
  ]
  const pic = ({ scene, folder, n }: (typeof pics)[number]) => {
    const p = photos.filter((x) => x.folder === folder)[n]
    return (
      <figure>
        <Parallax>{p ? <Image src={p.src} width={p.width} height={p.height} alt={t.gallery.scenes[scene]} sizes="(min-width: 900px) 60vw, 100vw" /> : <Scene id={scene} />}</Parallax>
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
      <section className="about-row last"><div className="wrap">{pic(pics[2])}<Reveal><h2 className="title">{t.story.originTitle}</h2><p>{t.story.origin}</p><p>{t.story.crane}</p><Link className="btn" href={`/${lang}/visit`}>{t.hero.map}</Link></Reveal></div></section>
    </>
  )
}
