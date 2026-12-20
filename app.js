const $ = (s) => document.querySelector(s)
const paths = {
  home: 'M3 10l9-8 9 8v11h-6v-8H9v8H3Z',
  cap: 'M2 9l10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5m4-3v8',
  headphones:
    'M3 16v-4a9 9 0 1 1 18 0v4M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z',
  wave: 'M3 10v4m4-9v14m5-17v20m5-15v10m4-7v4',
  cards: 'M4 16 2 5l12-2 1 3M8 7l14 2-2 13-14-2ZM11 12l7 1m-7 3 4 .5',
  settings:
    'M3 6h7m4 0h7M3 18h3m4 0h11M3 12h12m4 0h2M14 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM19 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM10 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  flame: 'M13 2q1 6-5 10l-1-5Q-2 21 12 22q11-1 8-12l-3 3q1-6-4-11Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',

  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  bookmark: 'M6 21V4q0-1 1-1h10q1 0 1 1v17l-6-4Z',
  note: 'M13 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-8M9 15l1-4L19 2l3 3-9 9Z',
  mic: 'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6',
  play: 'M6 4v16l13-8Z',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  down: 'M6 9l6 6 6-6',
  check: 'm5 12 5 5L20 7',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  layers: 'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  video: 'M3 5h18v14H3ZM10 9l5 3-5 3Z',
  bulb: 'M9 18c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9ZM10 22h4',
  target: 'M21 12a9 9 0 1 1-9-9m0 5a4 4 0 1 0 4 4m-4 0L22 2M17 7V3m0 4h4',
  radio: 'M4 9h16v11H4ZM8 9l9-5M8 15a2 2 0 1 0 0-.01M14 13h3m-3 3h3',
  abc: 'M2 20 7 5l5 15M4 15h6M14 5v15h4.5a3.5 3.5 0 0 0 0-7H14m0-8h3.5a3 3 0 0 1 0 6H14',
}
function icon(k, size = 18, fill = false) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill || k === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`
}
const lessons = [],
  groups = modules.map(([title, items], m) => {
    const ids = []
    for (const [name, hint, words, line, id, time, author, original] of items) {
      const add = (practice) => {
        ids.push(lessons.length)
        lessons.push({
          i: lessons.length,
          m,
          title,
          name,
          hint,
          words,
          line,
          id,
          time,
          author,
          original,
          practice,
        })
      }
      add(false)
      if (m >= 3 && m <= 21) add(true)
    }
    return { title, ids }
  })
// Keep the original 215 storage keys and deep links. Display order comes from groups.
workshops.forEach(
  ([name, hint, words, line, id, time, author, original], m) => {
    const i = lessons.length
    groups[m].ids.push(i)
    lessons.push({
      i,
      m,
      title: groups[m].title,
      name,
      hint,
      words,
      line,
      id,
      time,
      author,
      original,
      practice: false,
      workshop: true,
    })
  },
)
const order = groups.flatMap((g) => g.ids)
const accentCount = groups.length
// Persist listening separately from the original course. Lesson IDs start at #lesson-240.
const listenOrder = []
for (const [title, guide, items] of listeningModules) {
  const m = groups.length,
    ids = []
  for (const [name, hint, line, id, time, author, original] of items) {
    const i = lessons.length
    lessons.push({
      i,
      m,
      title,
      name,
      hint,
      line,
      id,
      time,
      author,
      original,
      guide,
      listening: true,
    })
    ids.push(i)
    listenOrder.push(i)
  }
  groups.push({ title, ids })
}
// Accent practice steps repeat the video ID but have independent progress.
const lessonByVideo = new Map(
  [...order, ...listenOrder].filter(i => !lessons[i].practice).map(i => [lessons[i].id, i]),
)
const listenResume = () =>
  listenOrder.includes(state.listenLast) && !state.done[state.listenLast]
    ? state.listenLast
    : (listenOrder.find((i) => !state.done[i]) ?? listenOrder[0])
const main = $('main'),
  pad = (n) => String(n).padStart(2, '0')
const storageKey = 'accentLab1'
const maps = [
  'done',
  'notes',
  'saved',
  'checks',
  'review',
  'read',
  'spoken',
  'known',
  'activity',
  'seconds',
  'recent',
  'radioSeconds',
]
function loadProgress(raw) {
  const parsed = JSON.parse(raw || '{}')
  const progress =
    parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  for (const key of maps) {
    const value = progress[key]
    if (!value || typeof value !== 'object' || Array.isArray(value))
      progress[key] = {}
  }
  for (const [key, note] of Object.entries(progress.notes)) {
    if (typeof note !== 'string') delete progress.notes[key]
  }
  if (!Number.isInteger(progress.goal) || progress.goal < 1 || progress.goal > 720)
    delete progress.goal
  if (![0.7, 0.88, 1].includes(progress.rate)) delete progress.rate
  if (!Number.isInteger(progress.story)) delete progress.story
  if (typeof progress.name !== 'string') delete progress.name
  else progress.name = progress.name.slice(0, 28)
  return progress
}
let state = loadProgress()
let lastSaved = null
try {
  lastSaved = localStorage.getItem(storageKey)
  state = loadProgress(lastSaved)
} catch {
  // Keep an unreadable original untouched until a valid backup is restored.
  lastSaved = null
  $('#status').textContent = 'আগের তথ্য পড়া যায়নি। Settings থেকে Backup ফিরিয়ে আনতে পারো।'
}
// Keep changes from other tabs for fields that this tab hasn't edited.
function mergeProgress(raw) {
  if (raw === lastSaved || !raw) return
  const before = loadProgress(lastSaved),
    incoming = loadProgress(raw)
  for (const key of new Set([...Object.keys(before), ...Object.keys(incoming)])) {
    if (key === '__proto__') continue
    if (maps.includes(key)) {
      // A backup restored in another tab can also remove old entries.
      const ids = new Set([...Object.keys(before[key]), ...Object.keys(incoming[key])])
      for (const id of ids) {
        if (id === '__proto__') continue
        if (JSON.stringify(state[key][id]) !== JSON.stringify(before[key][id])) continue
        if (Object.hasOwn(incoming[key], id)) state[key][id] = incoming[key][id]
        else delete state[key][id]
      }
    } else if (state[key] === before[key]) {
      if (Object.hasOwn(incoming, key)) state[key] = incoming[key]
      else delete state[key]
    }
  }
  lastSaved = raw
}
function save() {
  try {
    mergeProgress(localStorage.getItem(storageKey))
    const raw = JSON.stringify(state)
    if (raw !== lastSaved) localStorage.setItem(storageKey, raw)
    lastSaved = raw
    $('#status').textContent = ''
  } catch {
    $('#status').textContent = 'এই ব্রাউজারে পরিবর্তন সেভ করা যাচ্ছে না।'
  }
}
function escapeText(t) {
  const el = document.createElement('div')
  el.textContent = t
  return el.innerHTML
}
const count = (ids) => ids.filter((i) => state.done[i]).length
const next = () => order.find((i) => !state.done[i]) ?? -1
const resume = () =>
  order.includes(state.last) && !state.done[state.last]
    ? state.last
    : Math.max(0, next())
const link = (i) => '#lesson-' + (i + 1)
const nav = [
  ['home', 'home', 'Home', 'Home'],
  ['learn', 'layers', 'My Learning', 'Learn'],
  ['speaking', 'mic', 'Practice', 'Practice'],
  ['bookmarks', 'bookmark', 'Bookmarks', 'Saved'],
  ['notes', 'note', 'Notes', 'Notes'],
  ['settings', 'settings', 'Settings', 'Settings'],
]
let expanded = new Set([lessons[resume()].m]),
  page = '',
  search = ''
function mark(i) {
  return `<button data-mark="${i}" aria-label="Bookmark lesson ${typeof i === 'string' ? i : i + 1}" aria-pressed="${!!state.saved[i]}" class="${state.saved[i] ? 'marked green' : ''}">${icon('bookmark', 19, state.saved[i])}</button>`
}
function row(i) {
  const l = lessons[i],
    isNext = i === (l.listening ? listenResume() : resume()) && !state.done[i]
  return `<div class="row ${isNext ? 'next' : ''}"><a href="${link(i)}" class="grow"><span class="circle ${state.done[i] ? 'done' : ''}">${icon(state.done[i] ? 'check' : l.practice ? 'mic' : 'play', 15)}</span><div class="grow">${l.practice ? 'Practice · ' : ''}${l.name}${l.practice ? '' : `<small class="teacher">${l.workshop ? 'Mentor practice · ' : ''}${escapeText(l.author)}</small>`}${page === 'notes' ? '<div class="savedNote">' + escapeText(state.notes[i]) + '</div>' : ''}</div>${isNext ? '<span class="tag">' + ((l.listening ? state.listenLast : state.last) === i ? 'Resume' : i ? 'Up next' : 'Start here') + '</span>' : ''}<small class="time">${l.practice ? '5 min' : l.time}</small></a>${mark(i)}</div>`
}
function list() {
  const collection = page === 'bookmarks' || page === 'notes'
  let html = ''
  groups.forEach(({ title, ids }, m) => {
    if (!collection && m >= accentCount !== (page === 'listening')) return
    const filtered = ids.filter((i) => {
      const l = lessons[i]
      return (
        (page === 'bookmarks'
          ? state.saved[i]
          : page === 'notes'
            ? state.notes[i]?.trim()
            : true) &&
        [
          title,
          l.name,
          l.original,
          l.words,
          l.hint,
          l.line,
          l.author,
          l.practice ? 'practice' : 'video',
          state.notes[i],
        ]
          .join(' ')
          .toLowerCase()
          .includes(search)
      )
    })
    if (!filtered.length) return
    const open = collection || search || expanded.has(m),
      completed = count(ids)
    html += `<section class="box ${open ? 'open' : ''}"><button class="module" data-module="${m}" aria-expanded="${!!open}" ${collection || search ? 'disabled' : ''}><span class="num">${completed === ids.length ? icon('check') : pad(m >= accentCount ? m - accentCount + 1 : m + 1)}</span><span class="grow"><strong>${title}</strong><small>${collection || search ? filtered.length + ' results' : ids.length + ' lessons · ' + completed + ' completed'}</small></span>${collection || search ? '' : '<span class="' + (open ? 'up' : '') + '">' + icon('down') + '</span>'}</button>${open ? filtered.map(row).join('') : ''}</section>`
  })
  if (collection) html += englishSaved() + savedWords() + podcastSaved() + phonicsSaved() + radioSaved()
  $('#list').innerHTML =
    html ||
    `<div class="box pad"><p>${search ? 'কোনো লেসন পাওয়া যায়নি।' : page === 'notes' ? 'লেসনে নোট লিখলে এখানে দেখতে পাবে।' : 'লেসনের পাশে বুকমার্ক আইকনে চাপলে এখানে জমা হবে।'}</p><a class="line green" href="${link(page === 'listening' ? listenResume() : resume())}">Go to lesson ${icon('arrow')}</a></div>`
}
function home() {
  const listening = page === 'listening'
  const path = listening ? listenOrder : order
  const pathGroups = listening
    ? groups.slice(accentCount)
    : groups.slice(0, accentCount)
  const total = path.length,
    n = count(path),
    pct = Math.floor((n * 100) / total)
  main.innerHTML = `${
    listening
      ? `<section class="hero"><span class="badge"><i class="flag"></i> American English</span><h1>Listening roadmap</h1><p>ছোট সংলাপ থেকে গল্প ও পডকাস্ট। প্রথমবার শোনো, দ্বিতীয়বার নিজের ভাষায় বলো।</p>
 <div class="meta">${icon('layers')} 10 modules <b>·</b> ${icon('video')} 100 videos <b>·</b> 50 podcasts</div>
 <a class="primary" href="${link(listenResume())}">${n === total ? 'Review videos' : state.listenLast != null ? 'Continue listening' : 'Start listening'} ${icon('arrow')}</a></section>`
      : page
        ? ''
        : `<section class="hero"><span class="badge"><i class="flag"></i> Beginner to Advanced</span><h1>American Accent Mastery</h1><p>প্রতি মডিউলে মূল পাঠের পর মেন্টরের সঙ্গে একই বিষয় প্র্যাকটিস করো।</p>
 <div class="meta">${icon('layers')} 24 modules <b>·</b> ${icon('video')} 140 videos <b>·</b> ${icon('mic')} 99 exercises</div>
 <a class="primary" href="${link(resume())}">${n === total ? 'Review course' : n || state.last != null ? 'Continue learning' : 'Start learning'} ${icon('arrow')}</a></section>`
  }
 ${listening ? `<div class="jump"><label for="jumpModule">Jump to</label><select id="jumpModule"><option disabled selected>Choose a module</option>${pathGroups.map((g, j) => `<option value="${j + accentCount}" >${pad(j + 1)} · ${g.title}</option>`).join('')}</select></div>` : page ? '' : '<a class="outline listenLink" href="#listening">Listening · 100 videos, stories & podcasts ' + icon('arrow') + '</a>'}
 <div class="grid home"><div><div class="between heading"><h2>${listening ? 'Listening' : page ? nav.find((a) => a[0] === page)[2] : 'Learning path'}</h2><label class="search">${icon('search', 17)}<input type="search" placeholder="Search" aria-label="Search lessons"></label></div><div id="list"></div></div>
 <aside><div class="box pad progress"><h3>${listening ? 'Listening' : 'Accent'} progress</h3><div class="flex stats"><div class="ring" style="--amount:${pct}%"><strong>${pct}%</strong></div><div><b>${n}</b> <small>/ ${total}</small><br><small>Lessons completed</small></div></div><div class="between line"><small>Modules completed</small><strong>${pathGroups.filter((g) => count(g.ids) === g.ids.length).length} / ${pathGroups.length}</strong></div></div>
 <div class="box pad tip"><h3 class="flex">${icon('bulb', 22)} Practice tip</h3><p>ভিডিও থেকে ১০ সেকেন্ডের একটা অংশ বেছে নাও। তিনবার শুনে একই ছন্দে বলো। নিজের রেকর্ডিং শুনে পার্থক্য খুঁজে দেখো।</p><button class="line green" data-voice>Try voice recorder ${icon('arrow', 16)}</button></div></aside></div>`
  if (page === 'bookmarks' || page === 'notes') savedTabs()
  const input = $('input')
  if (listening)
    $('#jumpModule').onchange = (e) => {
      const m = Number(e.target.value)
      search = input.value = ''
      e.target.selectedIndex = 0
      expanded = new Set([m])
      list()
      $('[data-module="' + m + '"]').scrollIntoView({ block: 'start' })
    }
  input.value = search
  input.oninput = () => {
    search = input.value.trim().toLowerCase()
    list()
  }
  list()
}
function detail(l) {
  const {
    i,
    m,
    title,
    name,
    hint,
    words,
    line,
    id,
    time,
    author,
    original,
    practice,
  } = l
  if (!state.done[i]) {
    if (l.listening) state.listenLast = i
    else state.last = i
  }
  save()
  const last = groups[m].ids.at(-1) === i
  const path = l.listening ? listenOrder : order,
    pos = path.indexOf(i),
    prev = path[pos - 1],
    following = path[pos + 1]
  const drill =
    m < 10
      ? 'প্রতিটি শব্দ তিনবার বলো। তারপর বাক্যটি ধীরে আর স্বাভাবিক গতিতে রেকর্ড করো।'
      : m < 18
        ? 'বাক্যে জোর আর বিরতি চিহ্নিত করো। একটি শব্দ বদলে একই ছন্দে নতুন বাক্য বলো।'
        : 'বাক্যটি দিয়ে আলাপ শুরু করো। নিজের ভাষায় আরও তিনটি ইংরেজি বাক্য যোগ করে রেকর্ড করো।'
  const tasks = l.listening
    ? [
        'প্রথমবার লেখা না দেখে মূল ভাব বুঝেছি',
        'একটি ছোট অংশ শুনে হুবহু লিখেছি',
        'নিজের ভাষায় সারাংশ রেকর্ড করেছি',
      ]
    : practice
      ? [
          'ইংরেজি বাক্যটি না দেখে বলেছি',
          'রেকর্ডিং শুনে একটি পার্থক্য শনাক্ত করেছি',
          'সংশোধন করে আবার বলেছি',
        ]
      : [
          'ভিডিও দেখে মূল বিষয়টি বুঝেছি',
          'একটি অংশ শুনে একই ছন্দে বলেছি',
          'উদাহরণগুলো নিজে বলতে পারছি',
        ]
  if (last) tasks.push('এই মডিউলের আগের উদাহরণগুলো না দেখে বলতে পারছি')
  main.innerHTML = `<div class="between"><a href="#${l.listening ? 'listening' : 'accent'}" class="green">${icon('back')} ${l.listening ? 'Listening' : 'Learning path'}</a>${mark(i)}</div>
 <div class="lesson"><small>Module ${pad(m >= accentCount ? m - accentCount + 1 : m + 1)} · ${title} &nbsp; / &nbsp; Step ${pos + 1} of ${path.length}</small><h1>${practice ? 'Practice · ' : ''}${name}</h1><div class="meta">${practice ? 'Speaking exercise · 5 min' : author + ' · ' + time}</div></div>
 <div class="grid"><div class="lessonWrap">
 ${practice ? '' : `<section class="box"><iframe title="Video lesson" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${id}?rel=0"></iframe><div class="pad"><small>${escapeText(original)}</small><a class="green" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></section>`}
 <section class="box pad">${
   l.listening
     ? `<h3>Listen & respond</h3><p>${l.guide}</p><p><b>${hint}</b></p><div class="line"><small>Try saying this</small><h3>${line}</h3></div>`
     : `<h3>${l.workshop ? 'Mentor practice' : practice ? 'Speaking practice' : 'Lesson focus'}</h3><p>${hint}</p>${practice ? '<p>' + drill + '</p>' : ''}<div class="words">${words}</div><h3>${line}</h3>
 <p>${practice ? 'নিজের রেকর্ডিং আর মূল ভিডিওর উচ্চারণ মিলিয়ে দেখো।' : 'ভিডিওর একটি বাক্য শুনে থামাও। তারপর বক্তার সঙ্গে তাল মিলিয়ে বলো।'}</p>`
 }
 <button class="outline line" data-voice>${icon('mic')} Record your voice</button>
 ${practice ? '<a class="green line" href="' + link(prev) + '">Replay video lesson ' + icon('play', 14) + '</a>' : ''}</section>
 <div class="between controls">${prev != null ? '<a href="' + link(prev) + '">' + icon('back') + ' Previous</a>' : ''}<button class="primary" id="complete">${state.done[i] ? 'Mark incomplete' : following == null ? 'Complete lesson' : 'Complete & next'} ${icon('check')}</button>${following != null ? '<a href="' + link(following) + '">Next ' + icon('arrow') + '</a>' : ''}</div></div>
 <aside>${following != null ? `<section class="box pad"><small>UP NEXT · STEP ${pos + 2}</small><a class="green" href="${link(following)}">${lessons[following].practice ? 'Practice · ' : ''}${lessons[following].name} ${icon('arrow')}</a><small>${lessons[following].practice ? 'Record your answer' : escapeText(lessons[following].author)}</small></section>` : ''}<section class="box pad"><h3>${last ? 'Module review' : 'Self-assessment'}</h3>${tasks.map((task, j) => `<label class="task"><input type="checkbox" data-task="${j}" ${state.checks[i + '-' + j] ? 'checked' : ''}>${task}</label>`).join('')}</section>
 <section class="box pad"><h3>My notes</h3><textarea aria-label="Lesson notes" placeholder="যা শিখলে বা আবার প্র্যাকটিস করতে চাও…"></textarea><small>Saved in this browser</small></section><section class="box pad tip"><h3>Homework</h3><p>${l.listening ? 'আগামীকাল নোট না দেখে তিনটি মূল কথা বলো।' : `আগামীকাল ${words.split(' ')[0]} দিয়ে নতুন একটি বাক্য বলো।`} আজকের রেকর্ডিংয়ের সঙ্গে তুলনা করো।</p></section></aside></div>`
  $('textarea').value = state.notes[i] || ''
  $('textarea').oninput = (e) => {
    state.notes[i] = e.target.value
    save()
  }
  main.onchange = (e) => {
    if (e.target.hasAttribute('data-task')) {
      state.checks[i + '-' + e.target.dataset.task] = e.target.checked
      save()
    }
  }
  $('#complete').onclick = () => {
    state.done[i] = !state.done[i]
    if (!l.practice && episodes.some(ep => ep.id === l.id)) logTask('podcasts', i, state.done[i])
    logTask(l.listening ? 'listening' : 'accent', i, state.done[i])
    save()
    if (!state.done[i]) detail(l)
    else if (following != null) go(link(following))
    else go(l.listening ? 'listening' : 'accent')
  }
}
function readingLibrary() {
  const read = state.read || {}
  const completed = stories.filter((_, i) => read[i + 1]).length
  const current =
    Number.isInteger(state.story) && stories[state.story - 1] ? state.story : 1
  const firstUnread = stories.findIndex((_, i) => !read[i + 1]) + 1
  const start = read[current] ? firstUnread || 1 : current
  main.innerHTML = `<div class="reader">
 <div class="between shelf"><h2>Reading</h2><small>${completed} / ${stories.length} read</small></div>
 <progress aria-label="Stories read" value="${completed}" max="${stories.length}"></progress>
 <section class="box chapter"><small>${completed === stories.length ? 'REVIEW' : 'STORY ' + pad(start)}</small>
 <h1>${escapeText(stories[start - 1][0])}</h1><p>আগে গল্পটা পড়ো। তারপর রঙিন শব্দগুলোতে চাপ দিয়ে বাংলা অর্থ আর উদাহরণ দেখো।</p>
 <a class="primary line" href="#story-${start}">${completed === stories.length ? 'Read again' : state.story ? 'Continue reading' : 'Start reading'} ${icon('arrow')}</a></section>
 ${readingTopics
   .map((topic, j) => {
     const entries = stories.slice(j * 20, j * 20 + 20)
     return `<details class="box" ${Math.floor((start - 1) / 20) === j ? 'open' : ''}>
 <summary class="module flex"><span class="num">${pad(j + 1)}</span><span class="grow">${topic}</span><small>${entries.filter((_, i) => read[j * 20 + i + 1]).length}/${entries.length}</small>${icon('down')}</summary>
 ${entries
   .map(([title], i) => {
     const n = j * 20 + i + 1
     return `<div class="row"><a class="grow" href="#story-${n}"><span class="circle ${read[n] ? 'done' : ''}">${read[n] ? icon('check', 15) : pad(n)}</span>${escapeText(title)}</a>${icon('arrow', 16)}</div>`
   })
   .join('')}</details>`
   })
   .join('')}</div>`
}

function speakingPractice(hash) {
  const unit =
    speakingTasks.find((u) => 'speak-' + u.key === hash) || nextSpeaking()
  const inLevel = speakingTasks.filter((u) => u.stage === unit.stage)
  state.speaking = unit.key
  save()
  const index = speakingTasks.indexOf(unit)
  const completed = speakingTasks.filter((u) => state.spoken[u.key]).length
  main.innerHTML = `<div class="reader">
 <div class="between shelf"><h2>Speaking</h2><small role="status">${completed} / ${speakingTasks.length} practiced</small></div>
 <progress aria-label="Speaking practice" value="${completed}" max="${speakingTasks.length}"></progress>
 <div class="picker between"><select id="prompt" aria-label="Choose a speaking task">
 ${stages
   .map(
     ([level], stage) =>
       `<optgroup label="${level}">${speakingTasks
         .filter((u) => u.stage === stage)
         .map(
           (u) =>
             `<option value="${u.key}" ${u === unit ? 'selected' : ''}>${state.spoken[u.key] ? '✓ ' : ''}${u.title}</option>`,
         )
         .join('')}</optgroup>`,
   )
   .join('')}</select>
 <small>${inLevel.filter((u) => state.spoken[u.key]).length} / ${inLevel.length} in level</small></div>
 <article class="box chapter"><div class="between"><small>${unit.level} · Task ${index + 1}</small>${unit.key.startsWith('en-') ? `<a class="green" href="#${unit.key}">Full lesson ${icon('arrow', 16)}</a>` : ''}</div>
 <h1>${unit.title}</h1><h3 lang="en">${escapeText(unit.a)}</h3><p class="line" id="speakingTask">${unit.task}</p>
 <details class="line"><summary>Example reply</summary><div class="example" lang="en">${escapeText(unit.b)}</div>${unit.hint ? `<p>${unit.hint}</p>` : ''}</details>
 <button data-voice class="primary line">${icon('mic')} Record your answer</button>
 <p class="practiceTip">${state.spoken[unit.key] ? '✓ এই কাজের প্র্যাকটিস সেভ হয়েছে।' : 'বলা শেষ হলে Mark practiced চাপো। শুধু Next চাপলে কাজটি সম্পন্ন হিসেবে গণনা হবে না।'}</p>
 </article>
 <div class="between controls">${index ? `<a href="#speak-${speakingTasks[index - 1].key}">${icon('back', 16)} Previous</a>` : '<span></span>'}
 <button class="outline" id="spoken">${state.spoken[unit.key] ? 'Mark incomplete' : 'Mark practiced'}</button>
 ${speakingTasks[index + 1] ? `<a href="#speak-${speakingTasks[index + 1].key}">Next ${icon('arrow', 16)}</a>` : '<span></span>'}</div></div>`
  $('#prompt').onchange = (e) => (go('speak-' + e.target.value))
  $('#spoken').onclick = () => {
    state.spoken[unit.key] = !state.spoken[unit.key]
    logTask('speaking', unit.key, state.spoken[unit.key])
    speakingPractice('speak-' + unit.key)
  }
}

// Clean path routing: /english instead of /#english. Old /#x links still work.
function route() {
  try {
    return decodeURIComponent(location.pathname.slice(1)) || location.hash.slice(1)
  } catch {
    return 'invalid-route'
  }
}
function go(target, replace) {
  const r = String(target).replace(/^[#/]+/, '')
  const url = '/' + (r === 'home' ? '' : r)
  if (url !== location.pathname || location.hash)
    history[replace ? 'replaceState' : 'pushState'](null, '', url)
  render()
}
function cleanHash() {
  if (location.hash.length > 1)
    history.replaceState(null, '', '/' + location.hash.slice(1).replace(/^[\\/]+/, ''))
}

function render() {
  trackTime()
  const hash = route(),
    l = /^lesson-[1-9]\d*$/.test(hash) && lessons[Number(hash.slice(7)) - 1]
  const unit = units.find((u) => u.key === hash)
  const custom = sections.find(
    (s) => s.enabled !== false && s.route === '#' + hash && s.render,
  )
  page = ['notes', 'bookmarks'].includes(hash)
    ? hash
    : l || hash === 'accent'
      ? ''
      : 'english'
  if (hash === 'reading') page = 'reading'
  if (hash === 'speaking' || speakingTasks.some(u => hash === 'speak-' + u.key)) page = 'speaking'
  if (hash === 'listening' || l?.listening) page = 'listening'
  if (hash === 'stories' || (/^story-[1-9]\d*$/.test(hash) && stories[Number(hash.slice(6)) - 1])) page = 'stories'
  stopLessonAudio()
  main.onchange = null
  if (!hash || hash === 'home' || hash === 'daily') page = 'home'
  if (['learn', 'settings', 'vocabulary'].includes(hash)) page = hash
  const episode = episodes.find(ep => podcastLink(ep) === '#' + hash)
  const band = podcastBands.find(([id]) => hash === 'podcasts-' + id)
  const host = podcastTracks.find(t => t.route === '#' + hash)
  if (episode || band || host) page = 'podcasts'
  const phonicsLessonNow = phonicsLessons.find((x) => phonicsLink(x) === '#' + hash)
  if (phonicsLessonNow) page = 'phonics'
  if (custom) page = custom.id
  // Unknown or mistyped paths go home instead of silently opening the course.
  if (page === 'english' && hash !== 'english' && !unit) {
    history.replaceState(null, '', '/')
    page = 'home'
  }
  showNavigation()
  search = ''
  if (band) podcastHome(band)
  else if (host) podcastHostPage(host)
  else if (episode) podcastLesson(episode)
  else if (phonicsLessonNow) phonicsLesson(phonicsLessonNow)
  else if (custom) custom.render(main)
  else if (page === 'home' || page === 'learn') dashboard(page === 'learn')
  else if (page === 'settings') preferences()
  else if (page === 'vocabulary') vocabulary()
  else if (page === 'reading') readingLibrary()
  else if (page === 'speaking') speakingPractice(hash)
  else if (page === 'stories') readStory(hash)
  else if (unit) study(unit)
  else if (page === 'english') roadmap()
  else if (l) {
    expanded = new Set([l.m])
    detail(l)
  } else {
    expanded.add(lessons[page === 'listening' ? listenResume() : resume()].m)
    home()
  }
  syncVideoConnection()
  const heading = $('main h1') || $('main h2')
  document.title = page === 'home' ? 'AccentLab · Learn English'
    : (heading?.textContent.trim() || 'Learn English') + ' · AccentLab'
  radioMini()
  rememberSection(l, unit)
  if (hash === 'daily') $('#daily').scrollIntoView()
  else window.scrollTo(0, 0)
}
window.onhashchange = () => {
  cleanHash()
  render()
}
window.onpopstate = render
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return
  e.preventDefault()
  go(a.getAttribute('href'))
})
const rec = $('#rec'),
  record = $('#record'),
  playback = $('#playback')
$('#voice').innerHTML = icon('mic') + ' Voice recorder'
document.onclick = (e) => {
  const b = e.target.closest('button')
  if (!b) return
  if (b.id === 'voice' || b.hasAttribute('data-voice')) {
    stopLessonAudio()
    const task = $('#speakingTask') || $('#answerTask')
    $('#recordPrompt').textContent = task ? task.textContent : ''
    $('#recordPrompt').hidden = !task
    rec.showModal()
  }
  if (b.hasAttribute('data-module')) {
    const m = Number(b.dataset.module)
    if (expanded.has(m)) expanded.delete(m)
    else expanded.add(m)
    list()
  }
  if (page === 'bookmarks' && b.dataset.known) {
    toggleWord(b.dataset.known)
    list()
  }
  if (b.hasAttribute('data-mark')) {
    const i = b.dataset.mark
    state.saved[i] = !state.saved[i]
    save()
    if (page === 'bookmarks') list()
    else if (page === 'vocabulary' && $('.wordSearch select')?.value === 'saved')
      $('#words').dispatchEvent(new Event('savedchange'))
    else b.outerHTML = mark(i)
  }
}
let recorder,
  url,
  recorderSession = 0
function clearAudio() {
  if (url) URL.revokeObjectURL(url)
  playback.replaceChildren()
}
rec.onclose = () => {
  recorderSession++
  if (recorder?.state === 'recording') recorder.stop()
  recorder?.stream.getTracks().forEach((t) => t.stop())
  recorder = null
  record.disabled = false
  record.textContent = 'Start recording'
  clearAudio()
}
record.onclick = async () => {
  if (recorder?.state === 'recording') {
    record.disabled = true
    recorder.stop()
    return
  }
  const session = recorderSession
  let stream
  record.disabled = true
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    if (!rec.open || session !== recorderSession) {
      stream.getTracks().forEach((t) => t.stop())
      return
    }
    const chunks = [],
      r = new MediaRecorder(stream)
    recorder = r
    r.ondataavailable = (e) => chunks.push(e.data)
    r.onstop = () => {
      stream.getTracks().forEach((t) => t.stop())
      if (!rec.open || session !== recorderSession) return
      recorder = null
      record.disabled = false
      record.textContent = 'Start recording'
      clearAudio()
      url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }))
      playback.innerHTML = `<audio controls src="${url}"></audio><a href="${url}" download="practice.${r.mimeType.includes('mp4') ? 'm4a' : r.mimeType.includes('ogg') ? 'ogg' : 'webm'}">Download recording</a>`
    }
    clearAudio()
    r.start()
    record.textContent = 'Stop recording'
  } catch {
    stream?.getTracks().forEach((t) => t.stop())
    if (!rec.open || session !== recorderSession) return
    playback.textContent =
      'মাইক্রোফোন চালু হয়নি। HTTPS বা localhost থেকে খুলে মাইক্রোফোনের অনুমতি দাও।'
  } finally {
    if (session === recorderSession) record.disabled = false
  }
}

const units = stages.flatMap(([level, goal, items], stage) =>
  items.map(
    ([title, hint, a, b, q, right, wrong, other, task, why, accent], j) => ({
      key: 'en-' + (stage + 1) + '-' + (j + 1),
      level,
      goal,
      title,
      hint,
      a,
      b,
      q,
      right,
      wrong,
      other,
      task,
      why,
      accent,
      stage,
      j,
    }),
  ),
)
// Keep all English lesson keys so existing speaking progress and links still work.
const speakingTasks = stages.flatMap(([level], stage) => {
  const linked = units.filter((u) => u.stage === stage)
  const extra = extraSpeaking[stage].map(([key, title, a, task, b]) => ({
    key,
    title,
    a,
    task,
    b,
    stage,
    level,
  }))
  return [...linked.slice(0, 3), ...extra, linked[3]]
})
function nextSpeaking() {
  return (
    speakingTasks.find(
      (u) => u.key === state.speaking && !state.spoken[u.key],
    ) ||
    speakingTasks.find((u) => !state.spoken[u.key]) ||
    speakingTasks[0]
  )
}
const due = (u) => state.review[u.key]?.due <= Date.now()
const ready = () =>
  units.find((u) => u.key === state.current && !state.done[u.key]) ||
  units.find((u) => !state.done[u.key]) ||
  units.find(due) ||
  units[0]
function englishRow(u) {
  const k = u.key
  return `<div class="row"><a href="#${k}" class="grow"><span class="circle ${state.done[k] ? 'done' : ''}">${icon(state.done[k] ? 'check' : 'mic', 16)}</span><div class="grow">${u.title}${page === 'notes' ? '<div class="savedNote">' + escapeText(state.notes[k]) + '</div>' : ''}</div>${due(u) ? '<small>Review</small>' : ''}</a>${mark(k)}</div>`
}
function englishSaved() {
  const rows = units
    .filter(
      (u) =>
        (page === 'notes' ? state.notes[u.key]?.trim() : state.saved[u.key]) &&
        [u.title, u.level, state.notes[u.key]]
          .join(' ')
          .toLowerCase()
          .includes(search),
    )
    .map(englishRow)
  return rows.length
    ? '<section class="box"><h3 class="module">English</h3>' +
        rows.join('') +
        '</section>'
    : ''
}
let promptInstall
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  promptInstall = e
  if ($('#install')) $('#install').hidden = false
})
function roadmap() {
  const u = ready(),
    n = units.filter((a) => state.done[a.key]).length,
    queue = units.filter(due)
  main.innerHTML = `<section class="hero"><span class="badge"><i class="flag"></i> Starter to C1</span><h1>English for real life</h1><p>সহজ পরিচয় থেকে আত্মবিশ্বাসের সঙ্গে আলোচনা। শুনো, বলো, নিজেকে যাচাই করো।</p>
 <div class="meta">${icon('layers')} 6 levels <b>·</b> ${icon('book')} 24 lessons <b>·</b> ${icon('mic')} Speaking</div>
 <a class="primary" href="#${u.key}">${n === units.length ? 'Review lessons' : state.current ? 'Continue learning' : 'Start learning'} ${icon('arrow')}</a></section>
 <div class="shortcuts"><a href="#accent">Accent ${icon('arrow', 14)}</a><button id="jump">${queue.length ? `Review (${queue.length})` : 'Today’s practice'}</button><button id="how">Install app</button></div>
 <div class="grid home roadmap"><div><div class="heading between"><h2>Learning path</h2><small>${n} / 24 completed</small></div>
 ${stages
   .map(([title, goal], i) => {
     const group = units.filter((x) => x.stage === i)
     return `<details class="box" ${u.stage === i ? 'open' : ''}><summary class="module flex"><span class="num">${pad(i + 1)}</span><div class="grow"><strong>${title}</strong><small>${group.filter((a) => state.done[a.key]).length} / 4 completed</small></div>${icon('down')}</summary><p class="goal">${goal}</p>${group.map(englishRow).join('')}</details>`
   })
   .join('')}</div>
 <aside><div class="box pad"><h3>Today’s practice</h3><p>৫ মিনিট শুনে বলো। ১০ মিনিট নিজের উত্তর রেকর্ড করে শোনো।</p><a class="green line" href="#${u.key}">${u.title} ${icon('arrow')}</a>
 ${queue.length ? '<h3 class="line" id="dueHeading">Review due · ' + queue.length + '</h3>' + queue.map((a) => '<a class="green" href="#' + a.key + '">' + a.title + '</a>').join('') : ''}</div>
 <div class="box pad"><h3>American Listening</h3><p>১০০টি ভিডিওতে সংলাপ, গল্প আর পডকাস্ট শুনে ইংরেজি বলার অনুশীলন করো।</p><a href="#listening" class="green line">Start listening ${icon('arrow')}</a></div>
 <div class="box pad"><h3>American Accent</h3><p>উচ্চারণ, ছন্দ আর দ্রুত কথোপকথনের জন্য ১৪০টি ভিডিও ও ৯৯টি অনুশীলন।</p><a href="#accent" class="green line">Explore accent lessons ${icon('arrow')}</a></div>
 <details class="box pad install"><summary>Install AccentLab</summary><p>Android বা কম্পিউটারে ব্রাউজারের মেনুতে Install app দেখো। iPhone বা iPad-এ Safari থেকে Share → Add to Home Screen বেছে নাও।</p><button id="install" class="primary" ${promptInstall ? '' : 'hidden'}>Install app</button><p id="cacheInfo"></p></details></aside></div>`
  $('#how').onclick = () => {
    $('.install').open = true
    $('.install').scrollIntoView({ block: 'center' })
  }
  $('#jump').onclick = (e) => {
    e.preventDefault()
    const target = $('#dueHeading') || $('.roadmap aside h3')
    target.scrollIntoView({ block: 'start' })
  }
  installControls()
}
function installControls() {
  $('#install').onclick = async () => {
    if (promptInstall) {
      await promptInstall.prompt()
      promptInstall = null
      if ($('#install')) $('#install').hidden = true
    }
  }
  if ('serviceWorker' in navigator)
    navigator.serviceWorker.ready.then(() => {
      if ($('#cacheInfo')) $('#cacheInfo').textContent = 'অফলাইন পাঠ প্রস্তুত।'
    })
}
function study(u) {
  const {
    key: k,
    title,
    level,
    hint,
    a,
    b,
    q,
    right,
    wrong,
    other,
    task,
    why,
    accent,
    j,
  } = u
  const pos = units.indexOf(u),
    nextUnit = units[pos + 1],
    review = due(u)
  if (!state.done[k]) state.current = k
  const attempt = review ? k + ':review:' : k
  save()
  const answers = [right, wrong, other],
    offset = Math.floor(Math.random() * 3)
  const criteria = [
    'উদাহরণটি শুনে বা পড়ে নিজে বলেছি',
    'নিজের তথ্য দিয়ে না দেখে উত্তর দিয়েছি',
    'উত্তর শুনে একটি ভুল সংশোধন করেছি',
  ]
  if (j === 3)
    criteria.push('এই স্তরের আগের তিনটি কাজ নতুন উদাহরণ দিয়ে করতে পারছি')
  main.innerHTML = `<div class="between"><a href="#english" class="green">${icon('back')} English</a>${mark(k)}</div>
 <div class="lesson"><small>${level} · Lesson ${j + 1} of 4</small><h1>${title}</h1><p>${hint}</p></div>
 <div class="grid"><div class="lessonWrap"><section class="box pad"><h3>Listen & repeat</h3>
 ${[a, b].map((text, i) => `<button class="utterance" data-say="${i}">${icon('play', 16)} <span lang="en">${text}</span></button>`).join('')}<small id="speech" role="status">Device voice · en-US</small>
 <a href="${link(groups[accent - 1].ids[0])}" class="line green">Accent practice · ${groups[accent - 1].title} ${icon('arrow')}</a></section>
 <section class="box pad"><h3>Quick check</h3><strong>${q}</strong><div class="choices">${answers.map((_, i) => `<button class="outline" data-choice="${(i + offset) % 3}">${answers[(i + offset) % 3]}</button>`).join('')}</div><p role="status" id="result"></p></section>
 <section class="box pad"><h3>${j === 3 ? 'Level challenge' : 'Your turn'}</h3><p id="answerTask">${task}</p><button class="line outline" data-voice>${icon('mic')} Record your answer</button></section>
 <div class="controls between">${pos ? '<a href="#' + units[pos - 1].key + '">Previous</a>' : ''}<button id="finish" class="primary" disabled>${review ? 'Complete review' : state.done[k] ? 'Next' : 'Complete & next'}</button></div></div>
 <aside><section class="box pad"><h3>Self-assessment</h3>${criteria.map((t, i) => `<label class="task"><input type="checkbox" data-check="${i}" ${state.checks[attempt + i] ? 'checked' : ''}>${t}</label>`).join('')}<p id="guide">কুইজে সঠিক উত্তর দাও এবং অনুশীলন শেষে সবগুলো ঘরে টিক দাও।</p></section>
 <section class="box pad"><h3>My notes</h3><textarea aria-label="Lesson notes" placeholder="কী বদলাতে চাও?"></textarea><small>Saved in this browser</small></section></aside></div>`
  $('textarea').value = state.notes[k] || ''
  $('textarea').oninput = (e) => {
    state.notes[k] = e.target.value
    save()
  }
  document.querySelectorAll('[data-say]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const out = $('#speech'),
          failed = () =>
            (out.textContent = 'এই ডিভাইসে অডিও পাওয়া যায়নি। বাক্যটি পড়ে বলো।')
        if (!window.speechSynthesis) return failed()
        speechSynthesis.cancel()
        const s = new SpeechSynthesisUtterance([a, b][btn.dataset.say])
        s.lang = 'en-US'
        s.rate = state.rate || 0.88
        s.onerror = (e) => {
          if (!['interrupted', 'canceled'].includes(e.error)) failed()
        }
        speechSynthesis.speak(s)
      }),
  )
  let correct = !!state.checks[attempt + 'quiz'],
    missed = !!state.checks[attempt + 'missed']
  function update() {
    document.querySelectorAll('[data-choice]').forEach((button) => {
      button.classList.toggle(
        'correct',
        correct && button.dataset.choice === '0',
      )
    })
    $('#finish').disabled = !correct || !!$('[data-check]:not(:checked)')
    $('#guide').hidden = !$('#finish').disabled
    $('#result').textContent = correct
      ? 'সঠিক। ' + why
      : missed
        ? 'আবার চেষ্টা করো। ' + why
        : ''
  }
  document.querySelectorAll('[data-choice]').forEach(
    (btn) =>
      (btn.onclick = () => {
        correct = btn.dataset.choice === '0'
        if (!correct) {
          missed = true
          state.checks[attempt + 'missed'] = true
        }
        state.checks[attempt + 'quiz'] = correct
        save()
        update()
      }),
  )
  main.onchange = (e) => {
    if (e.target.hasAttribute('data-check')) {
      state.checks[attempt + e.target.dataset.check] = e.target.checked
      save()
      update()
    }
  }
  update()
  $('#finish').onclick = () => {
    if (!state.done[k] || review) {
      const round = missed ? 0 : Math.min(5, (state.review[k]?.round ?? -1) + 1)
      state.review[k] = {
        round,
        due: Date.now() + [1, 3, 7, 14, 30, 60][round] * 86400000,
      }
      state.checks[attempt + 'missed'] = false
      if (review) {
        state.checks[attempt + 'quiz'] = false
        criteria.forEach((_, i) => {
          state.checks[attempt + i] = false
        })
      }
      state.done[k] = true
      logTask('english', k, true)
      save()
    }
    go(review || !nextUnit ? 'english' : nextUnit.key)
  }
}
// Keep the current lesson and unsaved UI intact when connectivity changes.
function syncVideoConnection() {
  for (const frame of main.querySelectorAll('iframe')) {
    if (!navigator.onLine && !frame.hidden) {
      frame.hidden = true
      frame.insertAdjacentHTML('afterend',
        '<p class="pad offlineNote">ভিডিও দেখতে ইন্টারনেট লাগবে। বাকি অনুশীলন অফলাইনে করা যাবে।</p>')
    } else if (navigator.onLine && frame.hidden) {
      const note = frame.nextElementSibling
      if (note?.classList.contains('offlineNote')) note.remove()
      frame.hidden = false
      frame.src = frame.src
    }
  }
}
function connectivity() {
  syncVideoConnection()
  $('#offline').hidden = navigator.onLine
}
window.addEventListener('online', connectivity)
window.addEventListener('offline', connectivity)
connectivity()
if ('serviceWorker' in navigator) {
  let hadWorker = !!navigator.serviceWorker.controller
  navigator.serviceWorker
    .register('./sw.js')
    .then((reg) => {
      // Look for a new version whenever the app comes back to the screen.
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) reg.update().catch(() => {})
      })
    })
    .catch(() => {
      if ($('#cacheInfo'))
        $('#cacheInfo').textContent = 'অফলাইন পাঠ চালু করা যায়নি।'
    })
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadWorker) {
      hadWorker = true
      return
    }
    if ($('#updateBar')) return
    const bar = document.createElement('div')
    bar.id = 'updateBar'
    bar.setAttribute('role', 'status')
    bar.innerHTML =
      '<span>AccentLab-এর নতুন ভার্সন এসেছে।</span><button type="button" class="primary">Update</button>'
    bar.querySelector('button').onclick = () => location.reload()
    document.body.append(bar)
  })
}
cleanHash()
render()
