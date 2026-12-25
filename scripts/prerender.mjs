// Writes the rendered page into dist/index.html, so the content is there for
// search engines, link previews and visitors before any JavaScript runs.
import { readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const page = new URL('dist/index.html', root)
const marker = '<!--app-html-->'

const { render } = await import(new URL('dist-ssr/entry-server.js', root).href)
const template = await readFile(page, 'utf8')

if (!template.includes(marker)) {
  throw new Error(`dist/index.html is missing the ${marker} marker`)
}

await writeFile(page, template.replace(marker, () => render()))
await rm(new URL('dist-ssr/', root), { recursive: true, force: true })
console.log('Prerendered dist/index.html')
