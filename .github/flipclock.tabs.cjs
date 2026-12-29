// The three interactive Mac previews are separate from the full-page screenshots.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const gallery = Object.values(require('./flipclock.tabs.json'))
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const studio = 'https://vmnorth.com'
const portfolio = 'https://viacheslavmurakhin.com'
const labels = {
  '': ['Preview', 'Clock', 'Schedule', 'Background · Pro'],
  '/fr': ['Aperçu', 'Horloge', 'Horaires', 'Fond · Pro'],
  '/es': ['Vista previa', 'Reloj', 'Horario', 'Fondo · Pro'],
  '/ru': ['Предпросмотр', 'Часы', 'Расписание', 'Фон · Pro']
}
const version = '1.4.0'

// A public portfolio may refuse traffic from hosted runners. Only a 403 on
// navigation allows this alternative. Never mask an image or interaction failure.
const githubToken = process.env.GH_TOKEN
delete process.env.GH_TOKEN
async function checkPortfolioRelease(request) {
  const endpoint = 'https://api.github.com/repos/WenziLikes/Portfolio/commits/main/check-runs'
  const response = await fetch(endpoint, {redirect:'error', headers: githubToken
    ? {Authorization: 'Bearer ' + githubToken} : {}})
  assert.equal(response.status, 200, 'Cannot verify portfolio deployment')
  const checks = (await response.json()).check_runs
  const deployed = checks.find(c => c.app.slug === 'cloudflare-workers-and-pages' && c.name === 'Cloudflare Pages')
  assert.equal(deployed?.conclusion, 'success', 'Portfolio production deployment')
  const sha = deployed.head_sha
  assert.match(sha, /^[0-9a-f]{40}$/)
  const e2e = checks.find(c => c.app.slug === 'github-actions' && c.name === 'Playwright production E2E')
  assert.equal(e2e?.head_sha, sha, 'Portfolio test commit')
  assert.equal(e2e.conclusion, 'success', 'Portfolio browser tests')
  const root = 'https://raw.githubusercontent.com/WenziLikes/Portfolio/' + sha + '/'
  const test = await request.get(root + 'e2e/app.spec.ts')
  assert.equal(test.status(), 200)
  const code = await test.text()
  assert(code.includes('test("FlipClock ' + version + ' Preview switches every Mac screenshot'))
  for (const [index, {file, sha256}] of gallery.entries()) {
    const label = labels[''][index + 1]
    assert(code.includes('["' + label + '", "' + file + '"]'), file)
    const png = await request.get(root + 'src/assets/img/projects/' + file)
    assert.equal(png.status(), 200, file)
    assert.equal(hash(await png.body()), sha256, file)
  }
  console.log('Portfolio 403 on runner. Verified Cloudflare deployment, Playwright results and all three files at', sha)
}

async function verify(page, base, lang) {
  const url = base + lang + '/flipclock'
  const response = await page.goto(url, {waitUntil:'domcontentloaded'})
  if (base === portfolio && response.status() === 403) return 'forbidden'
  assert.equal(response.status(), 200, url)
  const card = page.locator('[data-clock-preview="' + version + '"]')
  const [preview, ...titles] = labels[lang]
  const caption = 'macOS · ' + version + ' ' + preview
  await card.getByText(caption, {exact:true}).waitFor()
  await card.getByText(/Mac App Store · 1\.2\.0/).waitFor()
  const buttons = card.getByRole('button')
  assert.deepEqual(await buttons.allTextContents(), titles, url)
  const image = card.locator('img')
  for (const index of [0, 1, 2, 0]) {
    const {file, sha256} = gallery[index]
    await buttons.nth(index).click()
    const pressed = card.locator('button[aria-pressed="true"]')
    assert.equal(await pressed.innerText(), titles[index], url)
    const shot = await image.evaluate(async img => {
      await img.decode()
      return [img.currentSrc, img.closest('a').href, img.naturalWidth, img.naturalHeight, img.alt]
    })
    const [src] = shot
    assert.deepEqual(shot.slice(1), [src, 1200, 750, 'FlipClock Display · ' + caption + ' · ' + titles[index]])
    assert.equal(new URL(src).origin, base)
    assert(new URL(src).pathname.split('/').pop().startsWith(file.slice(0, -4)), src)
    // Check the bytes returned by the site, even if the URL has a build hash.
    const digest = await page.evaluate(async src => {
      const response = await fetch(src)
      if (!response.ok) throw Error(src)
      const bytes = await crypto.subtle.digest('SHA-256', await response.arrayBuffer())
      return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('')
    }, src)
    assert.equal(digest, sha256, url + ' ' + titles[index])
  }
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), url)
  console.log(page.viewportSize().width, url, 'all Mac tabs OK')
}

async function run() {
  assert.equal(new Set(gallery.map(item => item.sha256)).size, 3)
  const browser = await chromium.launch()
  try {
    const client = await browser.newContext({serviceWorkers:'block', locale:'en-US', reducedMotion:'reduce'})
    for (const {github, sha256} of gallery) {
      const file = 'screenshots/' + github
      const response = await client.request.get('https://raw.githubusercontent.com/WenziLikes/FlipClock/main/' + file)
      assert.equal(response.status(), 200, file)
      assert.equal(hash(await response.body()), sha256, file)
    }
    await client.addInitScript(() => {
      for (const key of ['vm-analytics-consent','vmnorth-google-analytics-consent']) localStorage.setItem(key, 'denied')
      localStorage.setItem('theme', 'dark')
    })
    for (const base of [studio, portfolio]) {
      const results = await Promise.all([390, 1440].map(async width => {
        const page = await client.newPage()
        page.setDefaultTimeout(15000)
        await page.setViewportSize({width, height: width < 600 ? 844 : 960})
        await page.route('**/*', r => {
          const u = new URL(r.request().url())
          if (u.origin !== base || r.request().method() !== 'GET' || u.pathname.startsWith('/api/')) return r.abort()
          return r.continue()
        })
        try {
          for (const lang of base === studio ? Object.keys(labels) : ['']) {
            if (await verify(page,base,lang) === 'forbidden') return 'forbidden'
          }
        } finally { await page.close() }
      }))
      if (results.includes('forbidden')) await checkPortfolioRelease(client.request)
    }
  } finally { await browser.close() }
}
run().catch(e=>{console.error(e); process.exitCode=1})
