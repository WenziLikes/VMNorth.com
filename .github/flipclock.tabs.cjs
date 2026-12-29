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

async function verify(page, base, lang) {
  const url = base + lang + '/flipclock'
  assert.equal((await page.goto(url, {waitUntil:'domcontentloaded'})).status(), 200)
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
      await Promise.all([390, 1440].map(async width => {
        const page = await client.newPage()
        page.setDefaultTimeout(15000)
        await page.setViewportSize({width, height: width < 600 ? 844 : 960})
        await page.route('**/*', r => {
          const u = new URL(r.request().url())
          if (u.origin !== base || r.request().method() !== 'GET' || u.pathname.startsWith('/api/')) return r.abort()
          return r.continue()
        })
        for (const lang of base === studio ? Object.keys(labels) : ['']) await verify(page,base,lang)
        await page.close()
      }))
    }
  } finally { await browser.close() }
}
run().catch(e=>{console.error(e); process.exitCode=1})
