import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrOutDir = path.join(rootDir, 'dist-ssr')

async function prerender() {
  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  })

  const serverEntry = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href
  const { render } = await import(serverEntry)
  const appHtml = render()

  const htmlPath = path.join(distDir, 'index.html')
  const template = fs.readFileSync(htmlPath, 'utf-8')
  const placeholder = '<div id="root"></div>'

  if (!template.includes(placeholder)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html')
  }

  const finalHtml = template.replace(placeholder, `<div id="root">${appHtml}</div>`)
  fs.writeFileSync(htmlPath, finalHtml, 'utf-8')

  fs.rmSync(ssrOutDir, { recursive: true, force: true })
  console.log('✓ Prerendered static HTML into dist/index.html')
}

prerender().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
