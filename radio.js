// FM Radio: live American talk and news stations for real-speed listening.
// [id, name, city, time zone, group, stream URL, Radio Browser UUID, website, Bangla note]
// If a stream URL stops working, the player asks Radio Browser for a fresh one.
const radioStations = [
  ['wamu', 'WAMU 88.5', 'Washington, DC', 'America/New_York', 'Public radio news', 'https://wamu.cdnstream1.com/wamu.mp3', '11c28f97-0177-47d3-bf88-eb24b492c34f', 'https://wamu.org/', 'রাজধানীর খবর আর NPR-এর জাতীয় অনুষ্ঠান।'],
  ['gbh', 'GBH 89.7', 'Boston', 'America/New_York', 'Public radio news', 'https://wgbh-live.streamguys1.com/wgbh-noads', 'a90d165e-94bc-493f-bd77-32bada350c6f', 'https://www.wgbh.org/', 'খবর, সাক্ষাৎকার আর আলোচনা।'],
  ['wesa', 'WESA 90.5', 'Pittsburgh', 'America/New_York', 'Public radio news', 'https://ais-sa3.cdnstream1.com/2556_128.aac', 'd2897a78-336c-40f2-9102-fe38ea3d1b54', 'https://www.wesa.fm/', 'স্থানীয় খবর আর NPR অনুষ্ঠান।'],
  ['wosu', 'WOSU 89.7 NPR News', 'Columbus, Ohio', 'America/New_York', 'Public radio news', 'https://wosu.streamguys1.com/NPR_128', '70e8dcc9-5f8e-4225-8d8e-e7487a3791f5', 'https://www.wosu.org/', 'মধ্য-আমেরিকার উচ্চারণে খবর ও আলোচনা।'],
  ['cpr', 'CPR News', 'Denver, Colorado', 'America/Denver', 'Public radio news', 'https://stream1.cprnetwork.org/cpr1_lo', 'f484c318-7dd3-47f5-8bb8-10dda954fba0', 'https://www.cpr.org/', 'পরিষ্কার উচ্চারণের খবর, ধীর গতির সাক্ষাৎকার।'],
  ['laist', 'LAist 89.3', 'Los Angeles', 'America/Los_Angeles', 'Public radio news', 'https://laist.streamguys1.com/kpcc-mp3', 'eb5c3a35-9aca-4a7d-93f1-2ded620ec36b', 'https://laist.com/', 'ক্যালিফোর্নিয়ার খবর আর দৈনন্দিন জীবনের আলাপ।'],
  ['knpr', 'News 88.9 KNPR', 'Las Vegas', 'America/Los_Angeles', 'Public radio news', 'https://14103.live.streamtheworld.com/KNPRFM_SC', '0f51041c-4d85-4240-997a-5ce701d082d5', 'https://knpr.org/', 'নেভাডার খবর আর টক শো।'],
  ['cspan', 'C-SPAN Radio', 'Washington, DC', 'America/New_York', 'Public affairs', 'https://playerservices.streamtheworld.com/api/livestream-redirect/CSPANRADIO.mp3', '771964e5-3e72-11e8-b74d-52543be04c81', 'https://www.c-span.org/radio/', 'সংসদ, বক্তৃতা আর সাক্ষাৎকার — মার্কিন জনজীবনের আলোচনা।'],
  ['bloomberg', 'Bloomberg Radio', 'New York', 'America/New_York', 'Business news', 'https://tunein.cdnstream1.com/3521_96.mp3', 'bed6056a-86b8-4f7f-92b7-e11f3c72d5e7', 'https://www.bloomberg.com/audio', 'ব্যবসা, বাজার আর অর্থনীতির খবর — দ্রুত গতির আমেরিকান ইংরেজি।'],
].map(([id, name, city, tz, group, url, uuid, site, bn]) => ({ id, name, city, tz, group, url, uuid, site, bn }))
// NPR member stations often carry BBC World Service (British English) overnight.
const radioAllDay = new Set(['cspan', 'bloomberg'])
const radioGoal = 10
const radioPlanMinutes = 5
let radioAudio = null,
  radioNow = null,
  radioStatus = '',
  radioTick = null
const radioHour = (s) =>
  Number(new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: s.tz }).format(new Date()))
const radioClock = (s) =>
  new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: s.tz }).format(new Date())
const radioNight = (s) => !radioAllDay.has(s.id) && radioHour(s) < 5
const radioMinutes = () => Math.floor((Number(state.radioSeconds?.[dayKey()]) || 0) / 60)

function radioSaved() {
  const note = state.notes.radio
  if (page !== 'notes' || !note?.trim() ||
      !('fm radio ' + note).toLowerCase().includes(search)) return ''
  return `<section class="box"><h3 class="pad">FM Radio</h3>
    <div class="row"><a class="grow" href="#radio">${icon('radio')}<div class="savedNote grow">${escapeText(note)}</div>${icon('arrow')}</a></div></section>`
}

function radioProgress() {
  const last = radioStations.find((s) => s.id === state.radioLast) || radioStations[0]
  return {
    total: radioGoal,
    done: Math.min(radioGoal, radioMinutes()),
    unit: 'minutes',
    next: '#radio',
    label: last.name,
  }
}
function radioSetStatus(text) {
  radioStatus = text
  const out = $('#radioStatus')
  if (out) out.textContent = text
  radioMini()
  if (page === 'radio') radioMarkRows()
}
// Counts listening time only while audio is actually playing.
function radioCount() {
  clearInterval(radioTick)
  radioTick = setInterval(() => {
    if (!radioPlaying() || radioAudio.readyState < 2) return
    const d = dayKey()
    const before = radioMinutes()
    state.radioSeconds ??= {}
    state.radioSeconds[d] = (Number(state.radioSeconds[d]) || 0) + 5
    // Study pages already count their own time; avoid counting twice.
    if (document.hidden || ['radio', 'home', 'learn', 'settings', 'notes', 'bookmarks'].includes(page))
      state.seconds[d] = (Number(state.seconds[d]) || 0) + 5
    if (radioMinutes() >= radioPlanMinutes && !state.activity[d + '/radio/listen']) logTask('radio', 'listen', true)
    save()
    if (before !== radioMinutes() && ['home', 'learn'].includes(page)) {
      // Keep today's figures current without interrupting keyboard navigation.
      const focus = main.contains(document.activeElement) ? document.activeElement : null
      const links = [...main.querySelectorAll('a, button')]
      const index = links.indexOf(focus)
      dashboard(page === 'learn')
      if (index !== -1) main.querySelectorAll('a, button')[index]?.focus({preventScroll: true})
    }
    const m = $('#radioMinutes')
    if (m) m.textContent = radioMinutes() + ' / ' + radioGoal + ' min today'
  }, 5000)
}
async function radioFreshUrl(s) {
  try {
    const r = await fetch('https://all.api.radio-browser.info/json/stations/byuuid/' + s.uuid)
    const [info] = await r.json()
    return info?.url_resolved?.startsWith('https://') ? info.url_resolved : ''
  } catch {
    return ''
  }
}
async function radioPlay(id) {
  const s = radioStations.find((x) => x.id === id)
  if (!s) return
  if (radioNow === s && radioAudio) return radioStop()
  if (!navigator.onLine) return radioSetStatus('রেডিও শুনতে ইন্টারনেট লাগবে।')
  radioStop(true)
  stopLessonAudio()
  radioNow = s
  state.radioLast = s.id
  state.recent.radio = s.name
  save()
  radioSetStatus('Connecting to ' + s.name + '…')
  const start = async (url, retry) => {
    const audio = new Audio(url)
    radioAudio = audio
    audio.preload = 'none'
    const active = () => radioAudio === audio && radioNow === s
    const fail = (message) => {
      if (!active()) return
      radioStop()
      radioSetStatus(message)
    }
    audio.onplaying = () => {
      if (!active()) return
      state.lastSection = 'radio'
      save()
      radioSetStatus('● Live · ' + s.name)
      radioCount()
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: s.name + ' · Live',
          artist: s.city + ' · AccentLab FM',
          artwork: [{ src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' }],
        })
        for (const action of ['pause', 'stop']) {
          try {
            navigator.mediaSession.setActionHandler(action, () => radioStop())
          } catch { /* Some mobile browsers only support pause. */ }
        }
      }
    }
    audio.onwaiting = () => {
      if (!active()) return
      clearInterval(radioTick)
      radioSetStatus('Buffering ' + s.name + '…')
    }
    audio.onended = () => fail('সম্প্রচার শেষ হয়েছে। আবার শুনতে Listen চাপো।')
    audio.onerror = async () => {
      if (!active()) return
      clearInterval(radioTick)
      const fresh = retry && (await radioFreshUrl(s))
      // The user may have stopped or switched stations during the lookup.
      if (!active()) return
      if (fresh && fresh !== url) return start(fresh, false)
      fail(s.name + ' এখন চালু করা যাচ্ছে না। অন্য স্টেশন চেষ্টা করো।')
    }
    try {
      await audio.play()
    } catch (e) {
      if (e.name === 'NotAllowedError') fail('Listen বোতাম আবার চাপো।')
    }
  }
  await start(s.url, true)
}
function radioStop(quiet) {
  if (radioAudio) {
    radioAudio.onerror = radioAudio.onplaying = radioAudio.onwaiting = radioAudio.onended = null
    radioAudio.pause()
    radioAudio.removeAttribute('src')
    radioAudio.load()
  }
  radioAudio = null
  clearInterval(radioTick)
  if (!quiet) {
    radioNow = null
    if ('mediaSession' in navigator) navigator.mediaSession.metadata = null
    radioSetStatus('')
  }
}
const radioPlaying = () => !!(radioAudio && !radioAudio.paused && radioNow)
// Small "now playing" bar so the radio can keep going while studying elsewhere.
function radioMini() {
  let bar = $('#radioMini')
  const show = radioNow && page !== 'radio'
  if (!show) return bar?.remove()
  if (!bar) {
    bar = document.createElement('div')
    bar.id = 'radioMini'
    document.body.append(bar)
  }
  bar.innerHTML = `<a href="#radio">${icon('radio', 16)} <span>${escapeText(radioStatus || radioNow.name)}</span></a><button type="button" aria-label="Stop radio" id="radioMiniStop">■</button>`
  bar.querySelector('#radioMiniStop').onclick = () => radioStop()
}
function radioMarkRows() {
  main.querySelectorAll('[data-station]').forEach((b) => {
    const on = radioNow?.id === b.dataset.station
    b.classList.toggle('playing', on)
    b.setAttribute('aria-pressed', on)
    b.innerHTML = on ? '■ Stop' : icon('play', 14) + ' Listen'
  })
}
function radioHome() {
  const groups = [...new Set(radioStations.map((s) => s.group))]
  const night = radioStations.filter(radioNight).length
  main.innerHTML = `<section class="welcome"><div class="eyebrow">${radioStations.length} live stations · American English</div>
 <h1>FM Radio</h1><p>আমেরিকার আসল রেডিও, এখনই সরাসরি। খবর, টক শো আর সাক্ষাৎকার শুনে স্বাভাবিক গতির American accent-এ কান অভ্যস্ত করো।</p>
 <div class="numbers"><span>${icon('clock')} <b id="radioMinutes">${radioMinutes()} / ${radioGoal} min today</b></span></div>
 <p id="radioStatus" role="status">${escapeText(radioStatus)}</p></section>
 ${night ? `<section class="box pad tip"><h3 class="flex">${icon('bulb', 22)} এখন আমেরিকায় রাত</h3><p>রাতে অনেক NPR স্টেশন BBC World Service (British উচ্চারণ) বাজায়। এই সময়ে <b>C-SPAN Radio</b> বা <b>Bloomberg Radio</b> শোনো — লাইভ অনুষ্ঠানে অতিথি ও সময়ভেদে উচ্চারণ বদলাতে পারে।</p></section>` : ''}
 ${groups
   .map(
     (g) => `<section class="box radioGroup"><h3 class="pad">${g}</h3>${radioStations
       .filter((s) => s.group === g)
       .map(
         (s) => `<div class="row radioRow"><div class="grow"><b>${escapeText(s.name)}</b><small class="teacher">${escapeText(s.city)} · ${radioClock(s)} local${radioNight(s) ? ' · <span class="radioNight">night: may air BBC</span>' : ''}</small><small>${escapeText(s.bn)}</small></div><button class="outline" data-station="${s.id}" aria-pressed="false">${icon('play', 14)} Listen</button></div>`,
       )
       .join('')}</section>`,
   )
   .join('')}
 <div class="grid radioPractice"><section class="box pad"><h3>How to practice</h3><ol>
 <li>প্রথম ৫ মিনিট শুধু শোনো — বিষয়টা কী, বোঝার চেষ্টা করো।</li>
 <li>চেনা শব্দ বা নাম শুনলে নিচে লিখে রাখো।</li>
 <li>একটা ১০ সেকেন্ডের বাক্য বারবার বলো, উপস্থাপকের সুর আর জোর মিলিয়ে।</li>
 <li>যা শুনলে তার সারাংশ ৩০ সেকেন্ডে রেকর্ড করো।</li></ol>
 <p id="answerTask" hidden>রেডিওতে যা শুনলে, তার সারাংশ ৩০ সেকেন্ডে বলো।</p>
 <button class="outline line" data-voice>${icon('mic')} Record your summary</button></section>
 <section class="box pad"><h3>Words I heard</h3><textarea aria-label="Radio notes" placeholder="রেডিওতে শোনা নতুন শব্দ লেখো…"></textarea><small>Saved in this browser · রেডিওর স্ট্রিম স্টেশনগুলোর নিজস্ব; AccentLab শুধু চালায়।</small></section></div>`
  radioMarkRows()
  main.querySelectorAll('[data-station]').forEach(
    (b) => (b.onclick = () => radioPlay(b.dataset.station)),
  )
  $('textarea').value = state.notes.radio || ''
  $('textarea').oninput = (e) => {
    state.notes.radio = e.target.value
    save()
  }
}
