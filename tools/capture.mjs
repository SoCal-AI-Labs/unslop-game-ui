import { createRequire } from 'node:module'
import { mkdir, readFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'

const [mode, output, url, ...times] = process.argv.slice(2)
if (!output || !(mode === 'compare' || (['before', 'after'].includes(mode) && url))) {
  throw Error('Expected before|after DIR URL [milliseconds ...] or compare DIR')
}
const dir = resolve(output)
await mkdir(dir, { recursive: true })
const require = createRequire(process.env.PLAYWRIGHT_ROOT
  ? resolve(process.env.PLAYWRIGHT_ROOT, 'runner.cjs') : import.meta.url)
const { chromium } = require('playwright')
const viewport = { width: 1920, height: 1080 }
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  if (mode === 'compare') await compare(page)
  else await capture(page, mode === 'after')
} finally {
  await browser.close()
}

async function capture(page, late) {
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('response', r => { if (r.status() >= 400) errors.push(String(r.status()) + ' ' + r.url()) })
  const click = action => page.locator('[data-action="' + action + '"]').first().click()
  const shot = name => page.screenshot({ path: join(dir, mode + '-' + name + '.png') })
  const wait = ms => page.waitForTimeout(ms)
  await page.goto(url)
  const start = late ? 'quick-start' : 'difficulty'
  await page.locator('[data-action="' + start + '"]').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await wait(2100)
  await shot('menu')
  await click(start)
  if (late) {
    await click('dismiss-tutorial')
    await wait(500)
    await click('tower-archer')
    await page.mouse.click(660, 507)
  } else {
    await click('difficulty-normal')
    await click('map-1')
    await page.mouse.click(540, 499)
  }
  await click('tower-cannon')
  await page.mouse.click(...(late ? [1160, 490] : [909, 535]))
  await page.locator('[data-action="sell"]').first().waitFor()
  await click('call')
  if (late) {
    for (let i = 0; i < 2; i++) {
      const dismiss = page.getByRole('button', { name: 'Dismiss chronicle' })
      if (!(await dismiss.isVisible())) break
      await dismiss.click()
      await wait(300)
    }
  }
  await page.mouse.move(1500, 870)
  const started = Date.now()
  const delays = times.length ? times.map(Number) : late ? [12100] : [9400]
  for (const [i, delay] of delays.entries()) {
    if (!Number.isFinite(delay) || delay < 0) throw Error('Invalid delay')
    await wait(Math.max(0, started + delay - Date.now()))
    const name = delays.length === 1 ? 'hud' : 'hud-' + (i + 1)
    console.log(name, Date.now() - started, 'ms')
    await shot(name)
  }
  await click('pause')
  await page.mouse.move(1, 1)
  await page.locator('[data-action="resume"]').first().waitFor()
  await wait(800)
  await shot('pause')
  if (errors.length) throw Error(errors.join('\n'))
}

async function compare(page) {
  for (const screen of ['menu', 'hud', 'hero']) {
    const hero = screen === 'hero'
    const width = hero ? 1920 : 2880
    const height = hero ? 1080 : 890
    const [left, right] = await Promise.all(['before', 'after'].map(async side => {
      const file = side + '-' + (hero ? 'hud' : screen) + '.png'
      return 'data:image/png;base64,' + (await readFile(join(dir, file))).toString('base64')
    }))
    await page.setViewportSize({ width, height })
    await page.setContent(`<!doctype html><style>
      *{box-sizing:border-box}
      body{margin:0;background:#10161d;color:#fff7e8;font:600 ${hero ? 35 : 34}px Arial,sans-serif}
      main{display:grid;grid-template-columns:${hero ? '800px 1120px' : '1fr 1fr'};position:relative}
      header{height:${hero ? 126 : 80}px;display:flex;align-items:center;padding-left:36px;gap:16px}
      header:before{content:"";width:7px;height:1em;background:#91a3af}
      section+section header:before{background:#f2bc62}
      img{display:block;width:100%;height:${hero ? 840 : 810}px;object-fit:cover;object-position:left}
      main:after{content:"";position:absolute;left:${hero ? '798px' : 'calc(50% - 2px)'};top:0;bottom:0;width:4px;background:#10161d}
      footer{text-align:center;color:#dbc59d;font:500 26px/114px Arial,sans-serif;letter-spacing:.7px}
    </style><main>
      <section><header>BEFORE: stock AI UI</header><img src="${left}"></section>
      <section><header>AFTER: custom art + skills</header><img src="${right}"></section>
    </main>${hero ? '<footer>unslop-game-ui by @cryptowolf</footer>' : ''}`)
    await page.evaluate(() => Promise.all([...document.images].map(img => img.decode())))
    await page.screenshot({ path: join(dir, hero ? 'before-after.png' : 'compare-' + screen + '.png') })
  }
}
