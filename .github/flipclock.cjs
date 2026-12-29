// Documentation QA only. Read public pages without a user session or API access.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const hash = data => require('node:crypto').createHash('sha256').update(data).digest('hex')
const base = 'https://vmnorth.com'
const dir = path.resolve(__dirname, '../screenshots')
const manifest = path.join(__dirname, 'flipclock.json')
const refresh = process.argv.includes('--refresh')
const expected = refresh ? {} : JSON.parse(fs.readFileSync(manifest))
const files = new Map()
const problems = []
const routes = {
  '/vm-one': [['vm-one-alerts-desktop', 'vm-one-alerts-mobile', '#studio-alerts']],
  '/flipclock': [
    ['flipclock-themes-desktop', 'flipclock-themes-mobile', '#pro-themes'],
    ['flipclock-product', 'mobile-flipclock'],
    ['flipclock-devices', 'flipclock-devices-mobile', '#mobile-preview'],
    ['flipclock-prototype', null, 'section[aria-labelledby="weather-preview"]']
  ],
  '/flipclock/support': [
    ['flipclock-support', 'flipclock-support-version-mobile'],
    [null, 'flipclock-support-mobile', '#iphone'],
    ['flipclock-support-sync', null, 'article:has(a[href*="/sync-en-US"])'],
    ['flipclock-pro-desktop', 'flipclock-pro-mobile', '#pro-preview']
  ],
  '/flipclock/privacy': [
    ['flipclock-privacy', null],
    [null, 'flipclock-privacy-mobile', '#iphone'],
    ['flipclock-privacy-sync', null, 'section:has(> h2:text("Optional iCloud"))']
  ],
  '/flipclock/terms': [['flipclock-terms', 'flipclock-terms-mobile']],
  '/apps/flipclock-display/privacy-choices': [
    ['flipclock-privacy-choices', 'flipclock-privacy-choices-mobile', '#mobile-data']
  ],
  '/apps': [['apps-catalog', null], [null, 'apps-catalog-portfolio', 'main a[href="https://viacheslavmurakhin.com/privacy"]']]
}
const tracked = fs.readdirSync(dir).filter(n => /flipclock|^apps-catalog|^vm-one-alerts/.test(n)).sort()
const names = Object.values(routes).flat().flatMap(([a,b]) => [a,b]).filter(Boolean).map(n => n+'.png').sort()
assert.equal(new Set(names).size, names.length)
if (!refresh) {
  assert.deepEqual(tracked, names, 'Missing or untracked capture')
  assert.deepEqual(Object.keys(expected).sort(), names, 'Manifest coverage')
  for (const name of names) {
    assert.equal(hash(fs.readFileSync(path.join(dir,name))), expected[name].png, name+' differs from the reviewed capture')
  }
}

const assets = new Map()
async function digest(page, url) {
  const u = new URL(url, base)
  assert.equal(u.origin, base)
  if (!assets.has(u.href)) {
    const response = await page.request.get(u.href, { maxRedirects: 0 })
    assert.equal(response.status(), 200, u.pathname)
    assert.match(response.headers()['content-type'], /^image\//)
    assets.set(u.href, hash(await response.body()))
  }
  return assets.get(u.href)
}

// Compare coarse RGB tiles to tolerate minor font rasterization differences between hosts.
async function visualDifference(page, old, current) {
  return page.evaluate(async pair => {
    const [before, after] = await Promise.all(pair.map(async data => {
      const image = new Image()
      image.src = 'data:image/png;base64,' + data
      await image.decode()
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d')
      context.imageSmoothingQuality = 'high'
      context.drawImage(image, 0, 0, 32, 32)
      return context.getImageData(0, 0, 32, 32).data
    }))
    return before.reduce((n, v, i) => n + Math.abs(v - after[i]), 0) / (32 * 32 * 3)
  }, [old, current].map(b => b.toString('base64')))
}

async function capture(browser, route, mobile) {
  const width = mobile ? 390 : 1440, height = mobile ? 844 : 960
  const page = await browser.newPage({viewport: {width, height}, deviceScaleFactor: 1,
    serviceWorkers: 'block', locale: 'en-US', reducedMotion: 'reduce', timezoneId: 'UTC'})
  try {
    await page.addInitScript(() => localStorage.setItem('vmnorth-google-analytics-consent', 'denied'))
    await page.route('**/*', r => {
      const u = new URL(r.request().url())
      return u.origin === base && !u.pathname.startsWith('/api/') && r.request().method() === 'GET'
        ? r.continue() : r.abort()
    })
    const response = await page.goto(base + route, {waitUntil:'domcontentloaded'})
    assert.equal(response.status(), 200, route)
    assert.equal(page.url(), base + route)
    await page.locator('main h1').first().waitFor({timeout:60000})
    const main = page.locator('main').last()
    await main.evaluate(async root => {
      await Promise.all([...root.querySelectorAll('img')].map(img => {
        img.loading = 'eager'
        return img.decode()
      }))
      await document.fonts.ready
    })
    await page.waitForTimeout(500)
    if (route === '/flipclock' || route === '/flipclock/support') {
      assert.equal(await page.locator('#pro-preview a img').count(), 5, route)
      const links = await page.locator('#pro-themes a img').evaluateAll(images =>
        images.map(img => img.src === img.closest('a').href ? img.src : ''))
      assert.equal(links.length, 4)
      assert.equal(new Set(links).size, 4)
      assert(links.every(url => url.endsWith('-110-b15.webp')))
      if (route === '/flipclock') {
        assert.equal(await page.locator('video').getAttribute('poster'), '/flipclock-media/flipclock-poster-140.png')
        assert.equal(await page.locator('video source').getAttribute('src'), '/flipclock-media/flipclock-preview-140.mp4')
      }
    }
    if (route === '/vm-one') {
      assert.match(await page.locator('#studio-alerts').innerText(), /0\.1\.83 \(153\)/)
      assert.equal(await page.locator('#studio-alerts a img[src$="-153.webp"]').count(), 2)
    }
    const content = await main.evaluate(root => ({
      text: root.innerText.replace(/\s+/g,' ').trim(),
      links: [...root.querySelectorAll('a')].map(a => a.getAttribute('href')),
      images: [...root.querySelectorAll('img')].map(i => [i.currentSrc, i.alt]),
      styles: [...root.querySelectorAll('h1,h2,p,section,article,img')].map(e => {
        const s = getComputedStyle(e)
        return [s.color, s.backgroundColor, s.display, s.fontSize, s.fontWeight, s.borderRadius]
      })
    }))
    for (const img of content.images) img.push(await digest(page, img[0]))
    if (!['/apps','/flipclock','/vm-one'].includes(route)) {
      const og = await page.locator('meta[property="og:image"]').getAttribute('content')
      const sha = await digest(page, og)
      assert.equal(og, base+'/og/flipclock-display-product-'+sha.slice(0,8)+'.png')
      // The original file was marked immutable. Request the current revision explicitly.
      assert.equal(await digest(page, '/og/flipclock-display-product.png?v=' + sha.slice(0,8)), sha)
      content.preview = sha
    }
    const fingerprint = hash(JSON.stringify(content))
    for (const [desktop, phone, selector] of routes[route]) {
      const stem = mobile ? phone : desktop
      if (!stem) continue
      const name = stem + '.png'
      const gallery = ['#pro-preview','#pro-themes','#studio-alerts'].includes(selector)
      if (gallery) await page.setViewportSize({width, height:2000})
      const target = selector && page.locator(selector).first()
      if (target) {
        await target.evaluate((e, center) => {
          const y = e.getBoundingClientRect().top + scrollY
          scrollTo({top:y-(center ? (innerHeight-e.offsetHeight)/2 : innerWidth < 600 ? 109 : 142), behavior:'instant'})
        }, gallery || route === '/apps')
      }
      await page.waitForTimeout(400)
      if (target) {
        const box = await target.boundingBox()
        assert(box && box.y >= 50 && box.y < page.viewportSize().height - 30, name + ' anchor hidden')
      }
      const png = await (gallery ? target : page).screenshot({
        animations: 'disabled',
        // Keep floating chat and brief controls from obscuring article text.
        style: 'a[aria-label^="Project brief:"], button[aria-controls="support-chat-panel"] { visibility:hidden!important }'
      })
      const entry = {route, selector: selector || null, width:png.readUInt32BE(16), height:png.readUInt32BE(20), fingerprint, png:hash(png)}
      files.set(name, {entry, png})
      if (!refresh) {
        const prior = expected[name]
        if (prior.route !== route || prior.selector !== entry.selector || prior.fingerprint !== fingerprint) {
          problems.push(name + ' — page content, styling or media changed on ' + route)
        }
        const difference = await visualDifference(page, fs.readFileSync(path.join(dir,name)), png)
        if (difference > 6 || Math.abs(entry.height - prior.height) > 16 || entry.width !== prior.width) {
          problems.push(name + ' — layout changed, RGB difference ' + difference.toFixed(2))
        }
        console.log(name, difference.toFixed(2))
      }
    }
  } finally { await page.close() }
}

async function run() {
  const browser = await chromium.launch()
  try {
    for (const route of Object.keys(routes)) {
      console.log(route)
      await Promise.all([false,true].map(mobile => capture(browser, route, mobile)))
    }
    assert.deepEqual([...files.keys()].sort(), names)
    if (refresh) {
      for (const [name,{png}] of files) fs.writeFileSync(path.join(dir,name), png)
      fs.writeFileSync(manifest, JSON.stringify(Object.fromEntries(names.map(n => [n,files.get(n).entry])), null, 2)+'\n')
    }
    if (problems.length) throw Error(problems.join('\n'))
    console.log(names.length, refresh ? 'screenshots captured for review' : 'screenshots verified')
  } finally { await browser.close() }
}
run().catch(error => {console.error(error); process.exitCode = 1})
