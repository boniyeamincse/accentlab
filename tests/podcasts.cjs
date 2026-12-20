const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  })
  try {
    const p = await browser.newPage({ viewport: { width: 320, height: 760 } })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(5000)
    await p.goto(process.env.BASE_URL || 'http://127.0.0.1:39306')
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await p.context().setOffline(true)
    await p.click('.tileLink[href="#podcasts"]')
    await p.waitForSelector('#podHost')
    assert.deepEqual(
      await p.evaluate(() => [
        new Set(episodes.map((e) => e.id)).size,
        episodes.filter((e) => typeof podcastKey(e) === 'number').length,
        ...Array.from(
          document.querySelectorAll('.podLevel'),
          (el) => el.querySelectorAll('.podRow').length,
        ),
      ]),
      [300, 50, 50, 50, 50, 50, 50, 50],
    )
    const fits = async () =>
      assert(
        await p.evaluate(() => document.body.scrollWidth <= innerWidth),
        p.url(),
      )
    await fits()
    await p.fill('#podQuery', 'নাশতা')
    assert((await p.locator('.podRow').count()) > 0)
    await p.fill('#podQuery', '')
    await p.selectOption('#podHost', { label: 'American English Podcast' })
    assert.equal(await p.locator('.podRow').count(), 50)
    await p.locator('.podRow a').first().click()
    await p.fill('textarea', 'shared note')
    await fits()
    await p.check('[data-check="0"]')
    await p.click('[data-voice]')
    assert.match(await p.innerText('#recordPrompt'), /Blue Moon/i)
    await p.click('.close')
    await p.click('#complete')
    await p.waitForFunction(() => state.podcastLast === episodes[101].id)
    await p.reload()
    assert.deepEqual(
      await p.evaluate(() => [
        podcastProgress().done,
        count(listenOrder),
        state.notes[listenOrder[50]],
      ]),
      [1, 1, 'shared note'],
    )
    await p.click('.controls a:first-child')
    await p.waitForSelector('[data-check="0"]:checked')
    await p.click('#complete')
    assert.equal(await p.evaluate(() => count(listenOrder)), 0)
    await p.evaluate(() => (location.hash = podcastLink(episodes[299])))
    await p.waitForFunction(() => state.podcastLast === episodes[299].id)
    await fits()
    await p.fill('textarea', 'final note')
    await p.click('[data-mark]')
    await p.click('nav a[href="#bookmarks"]')
    await p.waitForSelector('.podRow')
    await p.click('.savedTabs a[href="#notes"]')
    await p.waitForSelector('.podRow .savedNote')
    assert.equal(await p.innerText('.podRow .savedNote'), 'final note')
    assert.deepEqual(errors, [])
    console.log(
      'Passed podcasts, mobile, offline, filters, shared progress, notes, recorder and bookmarks',
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
