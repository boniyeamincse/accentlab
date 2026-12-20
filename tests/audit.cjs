const { chromium } = require('playwright')
const assert = require('node:assert/strict')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  })
  try {
    const p = await browser.newPage({ viewport: { width: 320, height: 740 } })
    p.setDefaultTimeout(10000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    const open = (route) => p.evaluate((path) => go(path), route)
    await p.goto(process.env.BASE_URL || 'http://127.0.0.1:39306')
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await p.context().setOffline(true)

    // All 24 units need both a quiz explanation and a valid accent module.
    assert(
      await p.evaluate(() =>
        units.every(
          (u) =>
            typeof u.why === 'string' &&
            u.why &&
            u.accent > 0 &&
            u.accent <= accentCount,
        ),
      ),
    )
    await open('en-6-3')
    await p.click('[data-choice="0"]')
    assert.match(await p.innerText('#result'), /scale/)
    for (const box of await p.locator('[data-check]').all()) await box.check()
    await p.click('#finish')
    assert.equal(await p.innerText('.lesson h1'), 'Final speaking portfolio')

    // A unit name is not a directory tag. Each CTA belongs to the selected band.
    for (const band of ['beginner', 'advanced', 'intermediate']) {
      await open('podcasts-' + band)
      assert(
        await p.evaluate(
          (id) =>
            episodes.some(
              (ep) =>
                ep.category === id &&
                podcastLink(ep) ===
                  $('.podWelcome .primary').getAttribute('href'),
            ),
          band,
        ),
      )
      if (band === 'advanced')
        assert.equal(await p.locator('.podTags button').count(), 5)
    }
    await open('podcasts-advanced')
    await p.fill('#podQuery', 'Prices and entertainment')
    assert.equal(await p.locator('.podRow').count(), 5)
    await p.locator('.podRow a').first().click()
    assert.match(await p.innerText('.lesson'), /Prices and entertainment/)
    await p.fill('textarea', 'offline practice')
    assert(await p.isHidden('iframe'))
    await p.route('https://www.youtube-nocookie.com/**', (r) =>
      r.fulfill({ body: 'Online' }),
    )
    await p.context().setOffline(false)
    await p.waitForSelector('iframe')
    assert.equal(await p.locator('.offlineNote').count(), 0)
    assert.equal(await p.inputValue('textarea'), 'offline practice')
    await p.context().setOffline(true)
    await p.waitForSelector('.offlineNote')

    await open('radio')
    await p.fill('textarea', 'City news & <weather>')
    await p.evaluate(() => {
      state.radioSeconds[dayKey()] = 300
      save()
    })
    await open('notes')
    await p.fill('main input', 'weather')
    assert.match(await p.innerText('main .savedNote'), /<weather>/)
    await open('home')
    assert.match(
      await p.innerText('.planItem[href="#radio"]'),
      /5 \/ 5 minutes/,
    )
    await open('vocabulary')
    await p.locator('#words [data-mark]').first().click()
    await p.selectOption('.wordSearch select', 'saved')
    await p.click('#words [data-mark]')
    assert.equal(await p.locator('.wordCard').count(), 0)

    // Invalid imports and canceled replacement must leave notes untouched.
    await open('settings')
    const upload = (data) =>
      p.setInputFiles('#importData', {
        name: 'test.json',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify(data)),
      })
    await upload({ done: [], notes: {} })
    await p.waitForFunction(() =>
      $('#backupStatus').textContent.includes('backup'),
    )
    const dialog = p.waitForEvent('dialog').then((d) => d.dismiss())
    await Promise.all([dialog, upload({ done: {}, notes: {} })])
    assert.equal(
      await p.evaluate(
        () => JSON.parse(localStorage.getItem(storageKey)).notes.radio,
      ),
      'City news & <weather>',
    )
    for (const invalid of [
      '%',
      'story-999',
      'other-lesson-1',
      'speak-unknown',
    ]) {
      await open(invalid)
      assert.equal(new URL(p.url()).pathname, '/')
    }

    // Stopping while the recovery request is pending must not restart playback.
    await p.context().setOffline(false)
    assert(
      await p.evaluate(async () => {
        let resolve,
          starts = 0
        window.Audio = class {
          constructor() {
            starts++
          }
          play() {
            return Promise.resolve()
          }
          pause() {}
          load() {}
          removeAttribute() {}
        }
        radioFreshUrl = () => new Promise((r) => (resolve = r))
        await radioPlay('wamu')
        const pending = radioAudio.onerror()
        radioStop()
        resolve('https://example.org/retry')
        await pending
        return starts === 1 && radioAudio === null && !radioNow
      }),
    )
    assert.deepEqual(errors, [])
    console.log(
      'Passed final lesson transition, podcast categories, reconnect, radio, backup, vocabulary and routing',
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
