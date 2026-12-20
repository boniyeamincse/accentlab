const { chromium } = require('playwright')
const assert = require('node:assert/strict')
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
    const fits = async () =>
      assert(
        await p.evaluate(() => document.body.scrollWidth <= innerWidth),
        'overflow ' + p.url(),
      )
    // Course shape: 7 levels, 60 unique lessons, every sound key defined.
    assert.deepEqual(
      await p.evaluate(() => [
        phonicsData.length,
        phonicsLessons.length,
        new Set(phonicsLessons.map((l) => l.id)).size,
        phonicsLessons.every((l) => l.s.every(([, k]) => phonicsSounds[k])),
        phonicsCredits.length,
      ]),
      [7, 60, 60, true, 80],
    )
    // Every recorded clip was precached, so lessons work offline.
    await p.waitForFunction(async () => {
      const keys = await caches.keys()
      const c = await caches.open(keys.find((k) => k.startsWith('accentlab-shell-')))
      return (await c.keys()).filter((r) => r.url.includes('/assets/phonics/')).length === 80
    })
    await p.context().setOffline(true)
    assert.equal(
      await p.getAttribute('.tileLink:first-child', 'href'),
      '#phonics',
    )
    await p.click('.tileLink[href="#phonics"]')
    await p.waitForURL('**/phonics')
    assert.equal(await p.locator('.phLevel').count(), 7)
    await fits()
    await p.fill('#phQuery', 'sheep')
    assert((await p.locator('.phRow').count()) > 0)
    await p.fill('#phQuery', '')
    await p.locator('.phRow a').first().click()
    await p.waitForURL('**/phonics-abc')
    assert.equal(await p.locator('.phAbc button').count(), 26)
    await fits()
    await p.click('#complete')
    await p.waitForURL('**/phonics-satp')
    assert.equal(await p.locator('.phTile').count(), 4)
    // Recorded clip plays from the offline cache.
    await p.click('[data-clip="0"]')
    await p.waitForFunction(
      () => phonicsAudioEl && phonicsAudioEl.readyState >= 2 && !phonicsAudioEl.error,
    )
    await p.click('[data-blend="0"]')
    await p.waitForSelector('.seg.lit')
    await p.click('#phAsk')
    assert.equal(await p.locator('[data-choose]').count(), 2)
    await p.fill('textarea', 'sat pat tap')
    await p.check('[data-check="1"]')
    await p.click('#phDictCheck')
    assert.match(await p.innerText('#phDictResult'), /Listen/)
    await p.click('[data-voice]')
    assert.match(await p.innerText('#recordPrompt'), /Pat sat/)
    await p.click('.close')
    await fits()
    await p.reload()
    assert.deepEqual(
      await p.evaluate(() => [
        phonicsProgress().done,
        state.notes['ph-satp'],
        state.checks['ph-satp-1'],
        state.phonicsLast,
      ]),
      [1, 'sat pat tap', true, 'satp'],
    )
    // Advanced lesson, homophones hide listening quizzes, last lesson finishes.
    await p.evaluate(() => go('#phonics-homophones'))
    assert.equal(await p.locator('#phAsk').count(), 0)
    await p.evaluate(() => go('#phonics-clusters'))
    await fits()
    await p.click('[data-mark]')
    await p.click('#complete')
    await p.waitForURL('**/phonics')
    await p.click('nav a[href="#bookmarks"]')
    await p.waitForSelector('.phRow')
    await p.click('nav a[href="#home"]')
    assert.match(await p.innerText('.tileLink[href="#phonics"]'), /2 \/ 60/)
    assert.deepEqual(errors, [])
    console.log('Passed phonics: 60 lessons, offline audio, quiz, blend, notes, progress, bookmarks, mobile')
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
