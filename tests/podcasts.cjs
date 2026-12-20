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
    await p.evaluate(() => {
      const key = 'pod-' + episodes[0].id
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          done: { [key]: true, [listenOrder[0]]: true },
          notes: { [key]: 'old note' },
          saved: { [key]: true },
        }),
      )
    })
    await p.reload()
    await p.click('.tileLink[href="#podcasts"]')
    await p.waitForSelector('#podQuery')
    assert.deepEqual(
      await p.evaluate(() => [
        new Set(episodes.map((e) => e.id)).size,
        episodes.filter((e) => typeof podcastKey(e) === 'number').length,
        ...podcastBands.map(
          ([id]) => episodes.filter((e) => e.category === id).length,
        ),
        podcastProgress().done,
        state.notes[podcastKey(episodes[0])],
        state.saved[podcastKey(episodes[0])],
        podcastTracks.every((t) =>
          t.items.every(
            (e, i) =>
              e.order === i + 1 &&
              e.tag &&
              e.level >= 0 &&
              (!i || e.level >= t.items[i - 1].level),
          ),
        ),
      ]),
      [855, 115, 195, 270, 390, 2, 'old note', true, true],
    )
    await p.evaluate(() => {
      state.done = {}
      state.notes = {}
      state.saved = {}
      save()
    })
    const fits = async () =>
      assert(
        await p.evaluate(() => document.body.scrollWidth <= innerWidth),
        p.url(),
      )
    await fits()
    await p.fill('#podQuery', 'নাশতা')
    assert((await p.locator('.podRow').count()) > 0)
    await p.fill('#podQuery', '')
    for (const width of [320, 375, 768, 1280, 320]) {
      await p.setViewportSize({ width, height: 800 })
      for (const [band, count] of [
        ['intermediate', 9],
        ['advanced', 24],
        ['beginner', 8],
      ]) {
        await p
          .locator('a[href="#podcasts-' + band + '"]')
          .evaluate((a) => a.click())
        assert.equal(await p.locator('.podCard').count(), count)
        await fits()
      }
    }
    const newTracks = await p.evaluate(() =>
      podcastTracks
        .filter((t) => t.category === 'advanced' && t.items.length === 15)
        .map((t) => t.route),
    )
    assert.equal(newTracks.length, 22)
    for (const route of newTracks) {
      await p.evaluate((link) => go(link), route)
      assert.equal(await p.locator('.podRow').count(), 15)
      await fits()
    }
    await p.evaluate(() => go('host-acquired'))
    await p.locator('.podRow a').first().click()
    assert.match(await p.innerText('.lessonWrap'), /প্রতি ১০ মিনিট/)
    await fits()
    await p.evaluate(() => go('host-built'))
    await p.locator('.podRow a').nth(9).click()
    await p.click('#complete')
    assert.match(await p.innerText('.lesson .meta'), /NPR/)
    await fits()
    await p.click('.controls a:first-child')
    await p.click('#complete')
    await p.evaluate(() => go('host-rachel'))
    await fits()
    await p.locator('.podRow a').first().click()
    await p.click('#complete')
    assert.equal(await p.evaluate(() => count(order)), 1)
    await p.evaluate(() =>
      go(
        link(podcastKey(podcastTracks.find((t) => t.id === 'rachel').items[0])),
      ),
    )
    await p.click('#complete')
    assert.equal(await p.evaluate(() => podcastProgress().done), 0)
    await p.evaluate(() => go('podcasts-beginner'))
    await p.click('.podTags button:last-child')
    assert((await p.locator('.podMatch').count()) > 0)
    await p.click('a[href="#host-time"]')
    assert.equal(await p.locator('details .podRow').count(), 60)
    await p.evaluate(() => go(podcastLink(episodes[149])))
    await p.click('#complete')
    assert.equal(
      await p.evaluate(() => route()),
      await p.evaluate(() => podcastLink(episodes[350]).slice(1)),
    )
    await p.evaluate(() => {
      go(podcastLink(episodes[149]))
    })
    await p.click('#complete')
    await p.click('a[href="#host-shana"]')
    await p.click('a[href="#podcasts-intermediate"]')
    await p.click('a[href="#host-shana"]')
    await fits()
    assert.equal(await p.locator('.podRow').count(), 105)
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
