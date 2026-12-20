const { chromium } = require('playwright')
const assert = require('node:assert/strict')
// Uses live US radio streams, so it needs an internet connection.
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ['--autoplay-policy=no-user-gesture-required'],
  })
  try {
    const p = await browser.newPage({ viewport: { width: 320, height: 760 } })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(5000)
    await p.goto(process.env.BASE_URL || 'http://127.0.0.1:39306')
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await p.click('.tileLink[href="#radio"]')
    await p.waitForURL('**/radio')
    assert.equal(await p.locator('.radioRow').count(), 9)
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth))
    // Live MP3 stream plays and listening time is counted.
    await p.click('[data-station="wamu"]')
    await p.waitForFunction(() => /Live/.test(radioStatus), null, { timeout: 20000 })
    assert.equal(await p.getAttribute('[data-station="wamu"]', 'aria-pressed'), 'true')
    await p.waitForFunction(() => radioMinutes() >= 0 && (state.radioSeconds?.[dayKey()] || 0) >= 5, null, { timeout: 12000 })
    // Keeps playing on other pages with a mini player that can stop it.
    await p.click('nav a[href="#home"]')
    await p.waitForSelector('#radioMini')
    assert(await p.evaluate(() => radioPlaying()))
    await p.click('#radioMiniStop')
    assert.equal(await p.locator('#radioMini').count(), 0)
    assert(!(await p.evaluate(() => radioPlaying())))
    // A dead stream URL is replaced with a fresh one from Radio Browser.
    await p.click('.tileLink[href="#radio"]')
    await p.evaluate(() => (radioStations.find((s) => s.id === 'wamu').url = 'https://wamu.cdnstream1.com/does-not-exist.mp3'))
    await p.click('[data-station="wamu"]')
    await p.waitForFunction(() => /Live|এখন চালু করা যাচ্ছে না/.test(radioStatus), null, { timeout: 25000 })
    console.log('  recovery status:', await p.evaluate(() => radioStatus))
    await p.evaluate(() => radioStop())
    // Offline shows a message instead of failing silently.
    await p.context().setOffline(true)
    await p.click('[data-station="cspan"]')
    assert.match(await p.innerText('#radioStatus'), /ইন্টারনেট/)
    await p.fill('textarea', 'stimulus, bipartisan')
    await p.reload()
    assert.equal(await p.inputValue('textarea'), 'stimulus, bipartisan')
    assert.deepEqual(errors, [])
    console.log('Passed radio: stations, live playback, time count, mini player, URL recovery, offline, notes')
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
