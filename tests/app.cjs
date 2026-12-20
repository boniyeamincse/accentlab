const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  })
  try {
    const context = await browser.newContext({ acceptDownloads: true })
    const p = await context.newPage()
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(5000)
    const base = process.env.BASE_URL || 'http://127.0.0.1:39306'
    await p.goto(base)
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    // Unknown paths fall back to home.
    await p.evaluate(() => go('no-such-page'))
    await p.waitForSelector('.tiles')
    assert.equal(new URL(p.url()).pathname, '/')
    // Cached audio answers byte-range requests (Safari) with 206.
    assert.deepEqual(
      await p.evaluate(async () => {
        const r = await fetch('/assets/phonics/s.mp3', {
          headers: { Range: 'bytes=0-99' },
        })
        return [r.status, (await r.arrayBuffer()).byteLength]
      }),
      [206, 100],
    )
    // Backup download and restore.
    await p.evaluate(() => {
      state.done['ph-satp'] = true
      state.notes['ph-satp'] = 'backup note'
      save()
    })
    await p.click('nav a[href="#settings"]')
    const [download] = await Promise.all([
      p.waitForEvent('download'),
      p.click('#exportData'),
    ])
    const file = '/tmp/accentlab-backup-test.json'
    await download.saveAs(file)
    assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).notes['ph-satp'], 'backup note')
    await p.evaluate(() => {
      localStorage.clear()
      location.reload()
    })
    await p.waitForSelector('#exportData')
    assert.equal(await p.evaluate(() => state.notes['ph-satp']), undefined)
    fs.writeFileSync('/tmp/not-backup.json', '[1,2]')
    await p.setInputFiles('#importData', '/tmp/not-backup.json')
    await p.waitForFunction(() => /backup/.test($('#backupStatus').textContent))
    await Promise.all([p.waitForEvent('load'), p.setInputFiles('#importData', file)])
    assert.deepEqual(
      await p.evaluate(() => [state.notes['ph-satp'], phonicsProgress().done]),
      ['backup note', 1],
    )
    // Vocabulary: pager under the list, listen buttons, filter not clipped.
    await p.setViewportSize({ width: 1280, height: 900 })
    await p.evaluate(() => go('#vocabulary'))
    await p.waitForSelector('.wordCard')
    assert.equal(await p.locator('.wordCard [data-speak]').count(), 12)
    assert(
      await p.evaluate(() => $('.wordSearch select').getBoundingClientRect().width >= 130),
    )
    const firstWord = () => p.locator('.wordCard h3').first().textContent()
    const before = await firstWord()
    await p.click('[data-page="12"]')
    assert.notEqual(await firstWord(), before)
    await p.click('[data-page="-12"]')
    assert.equal(await firstWord(), before)
    // Offline: video pages explain that YouTube needs a connection.
    await context.setOffline(true)
    await p.evaluate(() => go(podcastLink(episodes[0])))
    await p.waitForSelector('.offlineNote')
    // New version: a changed sw.js activates at once and offers a reload.
    if (!process.env.BASE_URL) {
      await context.setOffline(false)
      const swFile = 'dist/sw.js'
      const original = fs.readFileSync(swFile, 'utf8')
      try {
        fs.writeFileSync(swFile, original + '\n// test update\n')
        await p.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r.update()))
        await p.waitForSelector('#updateBar', { timeout: 15000 })
        await Promise.all([p.waitForEvent('load'), p.click('#updateBar button')])
      } finally {
        fs.writeFileSync(swFile, original)
      }
    }
    assert.deepEqual(errors, [])
    console.log('Passed unknown route, audio byte ranges, backup restore, offline video note, update bar')
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
