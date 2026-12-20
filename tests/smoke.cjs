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
    const context = await browser.newContext()
    const p = await context.newPage()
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
    const openSection = async (id) => {
      await p.click('nav a[href="#learn"]')
      await p.click('.tileLink[href="#' + id + '"]')
    }
    assert.equal(await p.locator('.tileLink').count(), 7)
    await p.reload()
    await p.click('.tileLink[href="#vocabulary"]')
    assert.equal(await p.locator('.wordCard').count(), 12)
    await p.click('#later')
    await p.reload()
    assert.equal(
      await p.locator('.wordCard').first().getAttribute('id'),
      'word-5-1',
    )
    await p.fill('.wordSearch input', 'কাউন্টারের')
    await p.click('#word-1-2 [data-known]')
    await p.click('#word-1-2 [data-mark]')
    await p.selectOption('.wordSearch select', 'known')
    assert.equal(await p.locator('.wordCard').count(), 1)
    await p.click('nav [href="#bookmarks"]')
    await p.waitForSelector('#word-1-2')
    await p.click('#word-1-2 [data-mark]')
    assert.equal(await p.locator('.wordCard').count(), 0)
    await p.click('nav [href="#settings"]')
    await p.fill('[name=displayName]', 'Boni')
    await p.fill('[name=goal]', '15')
    await p.click('#preferences button')
    await p.click('.brand')
    await p.waitForSelector('.welcome')
    assert.match(await p.innerText('.welcome h1'), /Boni/)
    assert.match(await p.innerText('.tileLink[href="#vocabulary"]'), /1 \/ 300/)
    await p.click('[href="#daily"]')
    await p.waitForURL('**/#daily')
    await p.setViewportSize({ width: 375, height: 810 })
    assert(await p.isVisible('[data-tab=speaking]'))
    await p.click('nav [href="#home"]')
    await p.setViewportSize({ width: 1280, height: 840 })
    await openSection('reading')
    await p.waitForSelector('.reader details')
    assert.equal(await p.locator('.reader .row').count(), 100)
    await p.click('.reader .primary')
    await p.waitForURL('**/#story-1')
    await openSection('speaking')
    await p.waitForSelector('#prompt')
    assert.equal(await p.locator('#prompt option').count(), 120)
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
    assert.deepEqual(
      await p
        .locator('#prompt optgroup')
        .evaluateAll((gs) => gs.map((g) => g.children.length)),
      [20, 20, 20, 20, 20, 20],
    )
    assert(
      await p.evaluate(
        () =>
          new Set(speakingTasks.map((u) => u.key)).size === 120 &&
          speakingTasks.every((u) => u.title && u.a && u.task && u.b),
      ),
    )
    await p.selectOption('#prompt', 'sp-1-1')
    await p.waitForURL('**/#speak-sp-1-1')
    await p.click('#spoken')
    assert.equal(await p.getAttribute('progress', 'value'), '2')
    await p.reload()
    assert.equal(await p.getAttribute('progress', 'value'), '2')
    await p.click('.brand')
    await p.waitForSelector('.welcome')
    assert.match(await p.innerText('.tileLink[href="#speaking"]'), /2 \/ 120/)
    await p.click('.welcome a')
    await p.waitForSelector('#prompt')
    await p.selectOption('#prompt', 'en-6-4')
    await p.waitForURL('**/#speak-en-6-4')
    await openSection('accent')
    await openSection('listening')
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
    await openSection('listening')
    await p.waitForSelector('#jumpModule')
    assert.equal(await p.getAttribute('.hero .primary', 'href'), '#lesson-241')
    await p.selectOption('#jumpModule', '31')
    await p.click('.row a')
    await p.waitForURL('**/#lesson-310')
    await p.click('nav [href="#notes"]')
    await p.click('text=Listening lesson')
    await p.waitForURL('**/#lesson-240')
    await openSection('accent')
    await p.waitForSelector('.hero')
    assert.equal(await p.getAttribute('.hero .primary', 'href'), '#lesson-1')
    await openSection('english')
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
    await openSection('english')
    await p.waitForSelector('text=Review due')
    await openSection('accent')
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
    await p.click('.brand')
    await p.click('main a[href="#stories"]')
    await p.waitForURL('**/#story-1')
    assert.equal(await p.locator('option').count(), 100)
    assert.equal(await p.locator('.phrase').count(), 3)
    await p.click('.phrase')
    assert(await p.locator('.entry:focus').count())
    await p.click('#advance')
    await p.waitForURL('**/#story-2')
    await p.reload()
    assert.equal(await p.locator('progress').getAttribute('value'), '1')
    await openSection('accent')
    await p.click('.brand')
    await p.click('main a[href="#stories"]')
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
    // A review must not replace an unfinished lesson or lose mistakes on reload.
    await p.evaluate(() => {
      state.current = 'en-4-3'
      state.review['en-1-1'] = { due: 1, round: 3 }
      save()
    })
    await openSection('english')
    await p.click('#dueHeading + a')
    await p.click('[data-choice="1"]')
    await p.check('[data-check="0"]')
    await p.reload()
    assert(await p.isChecked('[data-check="0"]'))
    assert(await p.isDisabled('#finish'))
    await p.click('[data-choice="0"]')
    for (const item of await p.locator('[data-check]').all()) await item.check()
    await p.click('#finish')
    await p.waitForSelector('.hero')
    assert.equal(await p.getAttribute('.hero a', 'href'), '#en-4-3')
    assert.equal(await p.evaluate(() => state.review['en-1-1'].round), 0)
    await p.click('.hero a')
    const second = await p.context().newPage()
    await second.goto(p.url().split('#')[0] + '#en-2-2')
    await p.fill('textarea', 'first tab note')
    await second.fill('textarea', 'second tab note')
    await second.close()
    await p.reload()
    assert.equal(await p.inputValue('textarea'), 'first tab note')
    assert.equal(
      await p.evaluate(() => state.notes['en-2-2']),
      'second tab note',
    )
    await p.click('[data-voice]')
    await p.click('#record')
    await p.waitForFunction(() => recorder?.state === 'recording')
    await p.click('.close')
    await p.click('[data-voice]')
    assert.equal(await p.textContent('#record'), 'Start recording')
    assert.equal(await p.locator('#playback audio').count(), 0)
    await p.click('.close')
    assert.deepEqual(errors, [])
    console.log(
      'Passed review reload, multi-tab notes, recorder reset, mobile widths, offline navigation, quiz, notes, review, legacy progress and mock recording, 100 stories, 300 examples workshop transitions and Listening navigation',
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
