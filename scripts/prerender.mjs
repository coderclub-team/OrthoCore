import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import puppeteer from 'puppeteer-core'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const dist = path.join(root, 'dist')
const port = 4175
const baseUrl = `http://127.0.0.1:${port}`

const routes = ['/', '/about', '/products', '/quality', '/contact', '/privacy-policy', '/404']
const productsSrc = readFileSync(path.join(root, 'src/data/products.ts'), 'utf8')
for (const m of productsSrc.matchAll(/slug:\s*'([^']+)'/g)) routes.push(`/products/${m[1]}`)
const uniqueRoutes = [...new Set(routes)]

function findChrome() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
  ].filter(Boolean)
  for (const p of candidates) if (existsSync(p)) return p
  return null
}

const chrome = findChrome()
if (!chrome) {
  console.error('Chrome/Chromium not found. Set PUPPETEER_EXECUTABLE_PATH.')
  process.exit(1)
}

function waitForServer(proc) {
  return new Promise((resolve, reject) => {
    let out = ''
    const onData = (d) => {
      out += d.toString()
      if (out.includes('Local:') || out.includes('localhost') || out.includes('127.0.0.1')) resolve()
    }
    proc.stdout.on('data', onData)
    proc.stderr.on('data', onData)
    proc.on('exit', (code) => reject(new Error(`preview exited early (${code})\n${out}`)))
    setTimeout(() => resolve(), 4000)
  })
}

async function main() {
  const preview = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: root,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  try {
    await waitForServer(preview)
    const browser = await puppeteer.launch({
      executablePath: chrome,
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    })
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 800 })
    for (const route of uniqueRoutes) {
      const url = `${baseUrl}${route}`
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 })
      await new Promise((r) => setTimeout(r, 400))
      let html = await page.content()
      html = html.replaceAll(baseUrl, '')
      const outPath = route === '/' ? path.join(dist, 'index.html')
        : route === '/404' ? path.join(dist, '404.html')
        : path.join(dist, route.replace(/^\//, ''), 'index.html')
      mkdirSync(path.dirname(outPath), { recursive: true })
      writeFileSync(outPath, `<!doctype html>\n${html}`)
      console.log('prerendered', route)
    }
    await browser.close()

    // sitemap
    const site = 'https://ammayapparsurgicare.com'
    const today = new Date().toISOString().slice(0, 10)
    const urls = uniqueRoutes.filter((r) => r !== '/404').map((r) => `${site}${r === '/' ? '/' : r}`)
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`
    writeFileSync(path.join(dist, 'sitemap.xml'), xml)
    writeFileSync(path.join(root, 'public', 'sitemap.xml'), xml)
    console.log('sitemap generated')
  } finally {
    preview.kill('SIGTERM')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
