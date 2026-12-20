const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: [
      '--use-fake-device-for-media-stream',
      '--use-fake-ui-for-media-stream',
    ],
  })
  try {
    const p = await browser.newPage()
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(5000)
    await p.goto(process.env.BASE_URL || 'http://127.0.0.1:39306')
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    assert.deepEqual(
      await p.evaluate(() => [
        lessons.length,
        units.length,
        new Set(lessons.map((l) => l.id)).size,
      ]),
      [339, 24, 240],
    )
    for (const width of [320, 375, 768, 880, 1280]) {
      await p.setViewportSize({ width, height: 840 })
      await p.evaluate(() => document.fonts.ready)
      if (process.env.SHOTS)
        await p.screenshot({ path: '/tmp/english' + width + '.png' })
      assert(
        await p.evaluate(() => document.body.scrollWidth <= innerWidth),
        'overflow ' + width,
      )
    }
    await p.context().setOffline(true)
    await p.click('nav [href="#reading"]')
    await p.waitForSelector('.reader details')
    assert.equal(await p.locator('.reader .row').count(), 100)
    await p.click('.reader .primary')
    await p.waitForURL('**/#story-1')
    await p.click('nav [href="#speaking"]')
    await p.waitForSelector('#prompt')
    assert.equal(await p.locator('#prompt option').count(), 24)
    await p.click('#spoken')
    await p.reload()
    await p.waitForSelector('#prompt')
    assert.equal(await p.inputValue('#prompt'), 'en-1-2')
    await p.click('[data-voice]')
    assert(await p.isVisible('#recordPrompt'))
    await p.click('.close')
    for (const width of [320, 375, 840, 841, 940, 1071, 1280]) {
      await p.setViewportSize({ width, height: 840 })
      assert(
        await p.evaluate(
          () =>
            document.body.scrollWidth <= innerWidth &&
            document.querySelector('#voice').getBoundingClientRect().right <=
              innerWidth,
        ),
        'menu overflow ' + width,
      )
    }
    await p.selectOption('#prompt', 'en-6-4')
    await p.waitForURL('**/#speak-en-6-4')
    await p.click('nav [href="#accent"]')
    await p.click('nav [href="#listening"]')
    await p.waitForSelector('#jumpModule')
    assert.equal(await p.locator('[data-module]').count(), 10)
    assert.equal(await p.locator('.row').count(), 10)
    for (const width of [320, 375, 640, 850, 1040, 1280]) {
      await p.setViewportSize({ width, height: 840 })
      if (process.env.SHOTS)
        await p.screenshot({ path: '/tmp/listen' + width + '.png' })
      assert(
        await p.evaluate(() => document.body.scrollWidth <= innerWidth),
        'Listening overflow ' + width,
      )
    }
    await p.click('.hero .primary')
    await p.waitForURL('**/#lesson-240')
    await p.fill('textarea', 'Listening lesson')
    await p.click('[data-mark]')
    await p.click('#complete')
    await p.waitForURL('**/#lesson-241')
    await p.click('nav [href="#listening"]')
    await p.waitForSelector('#jumpModule')
    assert.equal(await p.getAttribute('.hero .primary', 'href'), '#lesson-241')
    await p.selectOption('#jumpModule', '31')
    await p.click('.row a')
    await p.waitForURL('**/#lesson-310')
    await p.click('nav [href="#notes"]')
    await p.click('text=Listening lesson')
    await p.waitForURL('**/#lesson-240')
    await p.click('nav [href="#accent"]')
    await p.waitForSelector('.hero')
    assert.equal(await p.getAttribute('.hero .primary', 'href'), '#lesson-1')
    await p.click('.brand')
    await p.waitForSelector('.roadmap')
    await p.reload()
    await p.click('.hero .primary')
    await p.fill('textarea', 'first note')
    await p.click('[data-mark]')
    await p.click('[data-choice="1"]')
    assert(await p.isDisabled('#finish'))
    await p.click('[data-choice="0"]')
    for (const c of await p.locator('[data-check]').all()) await c.check()
    await p.click('#finish')
    await p.waitForURL('**/#en-1-2')
    await p.reload()
    assert(await p.evaluate(() => state.done['en-1-1']))
    await p.click('a[href="#notes"]')
    await p.click('text=first note')
    assert.equal(await p.inputValue('textarea'), 'first note')
    await p.evaluate(() => {
      state.review['en-1-1'].due = 1
      save()
    })
    await p.click('.brand')
    await p.waitForSelector('text=Review due')
    await p.click('a[href="#accent"]')
    await p.click('.hero .primary')
    await p.click('#complete')
    await p.waitForURL('**/#lesson-2')
    await p.click('#voice')
    await p.click('#record')
    await p.waitForTimeout(650)
    await p.click('#record')
    await p.waitForSelector('audio')
    await p.click('.close')
    await p.click('#complete')
    await p.waitForURL('**/#lesson-3')
    await p.click('#complete')
    await p.waitForURL('**/#lesson-216')
    await p.click('#complete')
    await p.waitForURL('**/#lesson-4')
    await p.click('.controls a')
    await p.waitForURL('**/#lesson-216')
    await p.click('a[href="#stories"]')
    await p.waitForURL('**/#story-1')
    assert.equal(await p.locator('option').count(), 100)
    assert.equal(await p.locator('.phrase').count(), 3)
    await p.click('.phrase')
    assert(await p.locator('.entry:focus').count())
    await p.click('#advance')
    await p.waitForURL('**/#story-2')
    await p.reload()
    assert.equal(await p.locator('progress').getAttribute('value'), '1')
    await p.click('a[href="#accent"]')
    await p.click('a[href="#stories"]')
    await p.waitForURL('**/#story-2')
    await p.selectOption('#choose', '100')
    await p.waitForURL('**/#story-100')
    await p.click('#advance')
    await p.waitForURL('**/#story-2')
    for (const width of [320, 375, 768, 850, 1050, 1280]) {
      await p.setViewportSize({ width, height: 820 })
      await p.selectOption('#choose', '1')
      await p.waitForURL('**/#story-1')
      if (process.env.SHOTS)
        await p.screenshot({ path: '/tmp/read' + width + '.png' })
      assert(
        await p.evaluate(() => document.body.scrollWidth <= innerWidth),
        'reader overflow ' + width,
      )
    }
    assert(
      await p.evaluate(() => {
        if (
          new Set(order).size !== 239 ||
          new Set(stories.map((s) => s[0])).size !== 100
        )
          return false
        return stories.every(([t, text, words], i) => {
          readStory('story-' + (i + 1))
          return (
            document.body.scrollWidth <= innerWidth &&
            document.querySelector('.prose').textContent === text &&
            words.length === 3 &&
            words.every(
              ([w, b, e]) =>
                text.toLowerCase().includes(w.toLowerCase()) &&
                e.toLowerCase().includes(w.toLowerCase()) &&
                /[অ-হ]/.test(b),
            )
          )
        })
      }),
    )
    assert.deepEqual(errors, [])
    console.log(
      'Passed mobile widths, offline navigation, quiz, notes, review, legacy progress and mock recording, 100 stories, 300 examples workshop transitions and Listening navigation',
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
