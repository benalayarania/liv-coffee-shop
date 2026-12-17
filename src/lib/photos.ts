import 'server-only'
import { readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import type { Dict } from './i18n'
import { basePath } from './site'

export type LocalPhoto = { src: string; width: number; height: number; folder: string; name: string }
const folders = ['hero', 'interior', 'exterior', 'drinks', 'desserts', 'gallery', 'menu', 'instagram-clean'] as const

/** Reads the owner's photos from public/images at build time. Drop files in and rebuild. */
export async function localPhotos(only?: (typeof folders)[number][]): Promise<LocalPhoto[]> {
  const root = path.join(process.cwd(), 'public', 'images')
  const out: LocalPhoto[] = []
  for (const folder of only ?? folders.filter((f) => f !== 'menu' && f !== 'instagram-clean')) {
    const files = (await readdir(path.join(root, folder)).catch(() => [] as string[]))
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort()
    for (const file of files) {
      const { width = 1200, height = 900, orientation = 1 } = await sharp(path.join(root, folder, file)).metadata()
      const turned = orientation >= 5
      out.push({
        src: `${basePath}/images/${folder}/${encodeURIComponent(file)}`,
        width: turned ? height : width,
        height: turned ? width : height,
        folder,
        name: file.replace(/\.[^.]+$/, ''),
      })
    }
  }
  return out
}

export type PostId = keyof Dict['gallery']['photos']
/** Photos taken from the café's Instagram posts, with their captions. Files: public/images/instagram-clean. */
export async function instagramPhotos(t: Dict): Promise<(LocalPhoto & { name: PostId; alt: string })[]> {
  const captions = t.gallery.photos
  return (await localPhotos(['instagram-clean'])).flatMap((p) => (p.name in captions ? [{ ...p, name: p.name as PostId, alt: captions[p.name as PostId] }] : []))
}

export type Logo = { src: string; width: number; height: number }
/** First file in public/images/logo, shown in the header in place of the text name. */
export async function localLogo(): Promise<Logo | null> {
  const dir = path.join(process.cwd(), 'public', 'images', 'logo')
  const file = (await readdir(dir).catch(() => [] as string[])).filter((f) => /\.(svg|png|webp)$/i.test(f)).sort()[0]
  if (!file) return null
  const { width = 120, height = 44 } = await sharp(path.join(dir, file)).metadata()
  return { src: `${basePath}/images/logo/${encodeURIComponent(file)}`, width, height }
}
