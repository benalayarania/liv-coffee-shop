/**
 * Builds the static site for GitHub Pages. Run it on a throwaway checkout (CI does):
 * it removes the parts that need a server. Usage: node scripts/static.mjs before | after
 */
import { rm, writeFile } from 'node:fs/promises'

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

if (process.argv[2] === 'before') {
  if (!process.env.CI) throw new Error('This deletes source files. Set CI=1 and run it on a copy.')
  for (const p of ['src/proxy.ts', 'src/app/api', 'src/app/[lang]/[...rest]', 'src/app/robots.ts']) {
    await rm(p, { recursive: true, force: true })
  }
  await writeFile(
    'src/app/[lang]/actions.ts',
    `export type Field = 'name' | 'email' | 'message'
export type ContactState = { status: 'idle' | 'sent' | 'invalid' | 'unconfigured' | 'limited' | 'failed'; fields?: Field[]; values?: Record<Field, string> }
export async function sendContact(): Promise<ContactState> { return { status: 'unconfigured' } }
`,
  )
}

if (process.argv[2] === 'after') {
  const page = (body, head = '') => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">${head}<title>LIV Coffee Shop</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:16px;text-align:center;font:18px/1.5 system-ui;background:#a9bf6e;color:#2a1a11}a{color:inherit;margin:0 8px}</style></head><body>${body}
<p><a href="${base}/fr/">Français</a><a href="${base}/en/">English</a><a href="${base}/ar/" lang="ar">العربية</a></p></body></html>`
  await writeFile(
    'out/index.html',
    page(`<script>var l=(navigator.languages||[]).map(function(x){return x.slice(0,2)}).find(function(x){return ['fr','en','ar'].includes(x)})||'fr';location.replace('${base}/'+l+'/')</script><h1>LIV Coffee Shop</h1>`),
  )
  await writeFile('out/404.html', page('<h1>Cette page n’est pas à la carte</h1>', '<meta name="robots" content="noindex">'))
}
