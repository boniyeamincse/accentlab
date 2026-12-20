const vocabularyEntries = stories.flatMap(([title, , words], story) =>
  words.map(([word, bn, example], j) => ({
    key: 'word-' + (story + 1) + '-' + (j + 1),
    title,
    story: story + 1,
    word,
    bn,
    example,
  })),
)
const byWord = new Map(vocabularyEntries.map((w) => [w.key, w]))
const availableSections = () => sections.filter((s) => s.enabled !== false)
function showNavigation() {
  const active = [
    'home',
    'bookmarks',
    'notes',
    'settings',
    'speaking',
  ].includes(page)
    ? page
    : 'learn'
  $('nav').innerHTML = nav
    .map(
      ([key, k, title, short]) =>
        `<a href="#${key}" data-tab="${key}" class="${active === key ? 'active' : ''}" ${active === key ? 'aria-current="page"' : ''}>${icon(k, 20)}<span class="wideLabel">${title}</span><span class="phoneLabel">${short}</span></a>`,
    )
    .join('')
  $('nav').classList.toggle('notePage', page === 'notes')
}
function savedTabs() {
  const heading = $('.heading')
  heading.insertAdjacentHTML(
    'afterend',
    `<div class="savedTabs"><a class="${page === 'bookmarks' ? 'current' : ''}" href="#bookmarks">Bookmarks</a><a class="${page === 'notes' ? 'current' : ''}" href="#notes">Notes</a></div>`,
  )
  $('.home aside').remove()
  $('.home').classList.add('collectionView')
}
function dayKey(offset = 0) {
  const date = new Date()
  date.setDate(date.getDate() - offset)
  return (
    date.getFullYear() +
    '-' +
    pad(date.getMonth() + 1) +
    '-' +
    pad(date.getDate())
  )
}
function logTask(section, id, done) {
  state.activity[dayKey() + '/' + section + '/' + id] = done
}
function rememberSection(l, unit) {
  let id
  if (l) id = l.listening ? 'listening' : 'accent'
  else if (unit) id = 'english'
  else if (page === 'stories') id = 'reading'
  else if (['speaking', 'vocabulary'].includes(page)) id = page
  if (!id) return
  state.lastSection = id
  state.recent[id] =
    l?.name ||
    unit?.title ||
    (id === 'reading'
      ? stories[state.story - 1][0]
      : id === 'speaking'
        ? speakingTasks.find((u) => u.key === state.speaking)?.title
        : byWord.get(state.lastWord)?.word) ||
    ''
  save()
}
let startedAt = Date.now()
function trackTime() {
  const now = Date.now()
  const elapsed = Math.floor((now - startedAt) / 1000)
  startedAt = now
  if (
    ![
      'english',
      'listening',
      'podcasts',
      'phonics',
      '',
      'stories',
      'speaking',
      'vocabulary',
      'reading',
    ].includes(page) ||
    elapsed < 1 ||
    elapsed > 60
  )
    return
  const date = dayKey()
  state.seconds[date] = (Number(state.seconds[date]) || 0) + elapsed
  save()
}
setInterval(() => {
  if (!document.hidden) trackTime()
}, 15000)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) trackTime()
  else startedAt = Date.now()
})
window.addEventListener('pagehide', () => {
  if (!document.hidden) trackTime()
})
function progressFor(section) {
  const route = section.route
  if (section.getProgress) return section.getProgress()
  let total, done, unit, next, label
  switch (section.id) {
    case 'english': {
      const u = ready()
      total = units.length
      done = count(units.map((u) => u.key))
      unit = 'lessons'
      next = '#' + u.key
      label = u.title
      break
    }
    case 'accent':
    case 'listening': {
      const listening = section.id === 'listening'
      const ids = listening ? listenOrder : order
      const i = listening ? listenResume() : resume()
      total = ids.length
      done = count(ids)
      unit = listening ? 'videos' : 'steps'
      next = link(i)
      label = lessons[i].name
      break
    }
    case 'reading': {
      const n =
        stories[state.story - 1] && !state.read[state.story]
          ? state.story
          : stories.findIndex((_, i) => !state.read[i + 1]) + 1 || 1
      total = stories.length
      done = stories.filter((_, i) => state.read[i + 1]).length
      unit = 'stories'
      next = '#story-' + n
      label = stories[n - 1][0]
      break
    }
    case 'speaking': {
      const u = nextSpeaking()
      total = speakingTasks.length
      done = speakingTasks.filter((u) => state.spoken[u.key]).length
      unit = 'tasks'
      next = '#speak-' + u.key
      label = u.title
      break
    }
    case 'vocabulary': {
      const w = byWord.get(state.lastWord) || vocabularyEntries[0]
      total = vocabularyEntries.length
      done = vocabularyEntries.filter((w) => state.known[w.key]).length
      unit = 'entries'
      next = route
      label = w.word
      break
    }
    default:
      return { total: 0, done: 0, unit: '', next: route, label: section.title }
  }
  return { total, done, unit, next, label }
}
function dashboard(learn) {
  const cards = availableSections().map((s) => ({ ...s, ...progressFor(s) }))
  const fallback = state.current
    ? 'english'
    : state.listenLast != null
      ? 'listening'
      : state.last != null
        ? 'accent'
        : state.story
          ? 'reading'
          : state.speaking
            ? 'speaking'
            : null
  const recent =
    cards.find((c) => c.id === state.lastSection) ||
    cards.find((c) => c.id === fallback)
  const focus = recent || cards[0]
  const active = Object.keys(state.activity).filter(
    (key) => state.activity[key],
  )
  const days = new Set(active.map((k) => k.split('/')[0]))
  const today = active.filter((k) => k.startsWith(dayKey() + '/'))
  let streak = 0
  const skip = days.has(dayKey()) ? 0 : 1
  while (days.has(dayKey(streak + skip))) streak++
  const target = state.goal || 30
  const minutes = Math.floor((state.seconds[dayKey()] || 0) / 60)
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const plan = cards
    .filter((s) => s.total)
    .map((c) => ({
      ...c,
      goal: c.id === 'radio' ? radioPlanMinutes : c.id === 'vocabulary' ? 5 : 1,
      n: c.id === 'radio' ? radioMinutes() : today.filter((key) => key.split('/')[1] === c.id).length,
    }))
  const queue = units.filter(due)
  main.innerHTML = `
 ${
   !learn && focus
     ? `<section class="welcome">
 <div class="eyebrow"><span class="daydot"></span> ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
 <h1>${greeting}${state.name ? ', ' + escapeText(state.name) : ''}!</h1>
 <p>${recent ? 'যেখান থেকে থেমেছিলে, সেখান থেকেই শুরু করো।' : 'আজকের ইংরেজি শেখা শুরু করো। নিজের গতিতে এগিয়ে চলো।'}</p>
 <div class="numbers"><span>${icon('flame')} ${streak} day streak</span><span>${icon('clock')} ${minutes} min today</span><span>${icon('target')} ${Math.min(100, Math.floor((100 * minutes) / target))}% of goal</span></div>
 <div class="resumeStrip"><a class="primary" href="${focus.next}">${recent ? 'Continue learning' : 'Start learning'} ${icon('arrow')}</a><small>${escapeText(focus.title)} · ${escapeText(focus.label)}</small></div>
 </section>`
     : ''
 }
 <div class="between dashTitle"><h2>${learn ? 'My Learning' : 'Learning sections'}</h2><a class="green" href="${learn ? '#home' : '#daily'}">${learn ? 'Back home' : 'Today’s plan'} ${icon(learn ? 'home' : 'down', 16)}</a></div>
 <div class="tiles">${cards
   .map((c) => {
     const pct = c.total ? Math.floor((c.done * 100) / c.total) : 0
     return `<article class="tile" style="--tone:${c.color}"><a class="tileLink" href="${c.route}"><div class="between"><span class="tileIcon">${icon(c.icon || 'book', 26)}</span><span class="tileArrow">${icon('arrow', 18)}</span></div><h3>${escapeText(c.title)}</h3><div class="teaser">${escapeText(c.description)}</div>
 ${c.total ? `<div class="between counts"><span>${c.done} / ${c.total} ${c.unit}</span><b>${pct}%</b></div><div class="track"><div style="width:${pct}%"></div></div>` : ''}</a>
 ${state.recent[c.id] || learn ? `<a class="last" href="${c.next}"><span>${state.recent[c.id] ? 'Continue' : 'Start'}</span><span>${escapeText(c.label)}</span> ${icon('play', 14)}</a>` : ''}</article>`
   })
   .join('')}</div>
 <div class="dailyGrid" id="daily"><section class="box pad"><div class="between"><h3>Today’s plan</h3><small>${plan.filter((c) => c.n >= c.goal).length} / ${plan.length} goals</small></div>
 ${plan.map((c) => `<a href="${c.next}" class="planItem"><span class="circle ${c.n >= c.goal ? 'done' : ''}">${icon(c.n >= c.goal ? 'check' : c.icon, 16)}</span><span class="grow">${escapeText(c.title)}</span><small>${c.n} / ${c.goal} ${c.goal === 1 ? c.unit.replace(/ies$/, 'y').replace(/s$/, '') : c.unit}</small>${icon('arrow', 14)}</a>`).join('')}
 </section><aside><section class="box pad"><h3>Last 7 days</h3><div class="week">${Array.from(
   { length: 7 },
   (_, i) => {
     const d = new Date()
     d.setDate(d.getDate() - 6 + i)
     return `<div><small>${d.toLocaleDateString('en-US', { weekday: 'short' })}</small><span class="circle ${days.has(dayKey(6 - i)) ? 'done' : ''}">${days.has(dayKey(6 - i)) ? icon('check', 16) : d.getDate()}</span></div>`
   },
 ).join('')}</div>
 <small>Total study time · ${Math.floor(Object.values(state.seconds).reduce((sum, s) => sum + Number(s), 0) / 60)} min</small><a href="#settings" class="line green">Daily goal · ${target} minutes ${icon('arrow', 15)}</a></section>
 <section class="box pad"><h3>Quick access</h3>
 ${queue.length ? `<a class="line green" href="#${queue[0].key}">Review due · ${queue.length} ${icon('arrow')}</a>` : ''}
 <a class="line" href="#stories">${icon('book')} Daily stories</a>
 <a class="line" href="#notes">${icon('note')} My notes</a>
 <button class="line" data-voice>${icon('mic')} Voice recorder</button></section></aside></div>`
}
function preferences() {
  main.innerHTML = `<div class="reader"><h2>Settings</h2><form id="preferences" class="box pad"><label>Your name<input name="displayName" maxlength="28" placeholder="Optional"></label><label>Daily goal in minutes<input type="number" name="goal" min="1" max="720" required></label><label>Reading & dialogue speed<select name="speed"><option value=".7">Slow</option><option value=".88">Practice</option><option value="1">Normal</option></select></label><button class="primary">Save settings</button><small role="status"></small></form>
 <section class="box pad"><h3>Learning data</h3><p>প্রোগ্রেস, নোট আর পছন্দ এই ব্রাউজারে সেভ থাকে। শেখার পেজ সামনে খোলা থাকলে সময় গণনা হয়। প্রতিদিন অন্তত একটি কাজ শেষ করলে স্ট্রিক বাড়ে।</p><p>ব্রাউজারের ডেটা মুছলে বা নতুন ফোনে গেলে প্রোগ্রেস হারিয়ে যায়। মাঝে মাঝে Backup ফাইল সেভ করে রাখো, পরে Restore দিয়ে ফিরিয়ে আনো।</p><div class="flex backupActions"><button class="outline" id="exportData" type="button">Download backup</button><button type="button" class="outline" id="restoreData">Restore backup</button><input type="file" id="importData" accept="application/json,.json" hidden></div><small id="backupStatus" role="status"></small></section>
 <section class="box pad"><h3>Install AccentLab</h3><p>ব্রাউজারের মেনু থেকে Install app অথবা Safari থেকে Share → Add to Home Screen বেছে নাও।</p><button class="primary" id="install" ${promptInstall ? '' : 'hidden'}>Install app</button><p id="cacheInfo"></p></section>
 <section class="box pad author"><h3>About the author</h3><div class="authorCard"><img src="/assets/author.jpg" alt="Boni Yeamin" width="88" height="88" loading="lazy"><p><strong>Boni Yeamin</strong><br>Founder, Ariba Academy<br>Dhaka, Bangladesh<br><a href="mailto:boniyeamin.cse@gmail.com">boniyeamin.cse@gmail.com</a></p></div></section></div>`
  const form = $('#preferences')
  form.elements.displayName.value = state.name || ''
  form.elements.goal.value = state.goal || 30
  form.elements.speed.value =
    state.rate === 1 ? '1' : state.rate === 0.7 ? '.7' : '.88'
  form.onsubmit = (e) => {
    e.preventDefault()
    state.name = form.elements.displayName.value.trim()
    state.goal = Number(form.elements.goal.value)
    state.rate = Number(form.elements.speed.value)
    save()
    form.querySelector('small').textContent =
      $('#status').textContent || 'Settings saved'
  }
  installControls()
  $('#exportData').onclick = () => {
    save()
    const blob = new Blob([JSON.stringify(state, null, 1)], {
      type: 'application/json',
    })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'accentlab-backup-' + dayKey() + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    $('#backupStatus').textContent = 'Backup ফাইল ডাউনলোড হয়েছে।'
  }
  const picker = $('#importData')
  const status = $('#backupStatus')
  $('#restoreData').onclick = () => picker.click()
  picker.onchange = async () => {
    const file = picker.files[0]
    if (!file) return
    picker.value = ''
    let restored
    try {
      const data = JSON.parse(await file.text())
      if (!picker.isConnected) return
      const isMap = value => value && typeof value === 'object' && !Array.isArray(value)
      if (!isMap(data) || !isMap(data.done) || !isMap(data.notes) ||
          maps.some(key => key in data && !isMap(data[key])) ||
          Object.values(data.notes).some(note => typeof note !== 'string') ||
          Object.values(data.done).some(value => typeof value !== 'boolean') ||
          ('goal' in data && (!Number.isInteger(data.goal) || data.goal < 1 || data.goal > 720)))
        throw new Error('Invalid backup')
      restored = loadProgress(JSON.stringify(data))
    } catch {
      status.textContent = 'এটা সঠিক AccentLab backup ফাইল নয়। আগের তথ্য অপরিবর্তিত আছে।'
      return
    }
    // A restore replaces the current device's progress and notes.
    if ((state.name || state.goal || maps.some(key => Object.keys(state[key]).length)) &&
        !window.confirm('Backup ফিরিয়ে আনলে এই ব্রাউজারের বর্তমান প্রোগ্রেস ও নোট বদলে যাবে। চালিয়ে যাবে?')) return
    try {
      const raw = JSON.stringify(restored)
      localStorage.setItem(storageKey, raw)
      state = restored
      lastSaved = raw
      location.reload()
    } catch {
      status.textContent = 'তথ্য সেভ করা যায়নি। ব্রাউজারে খালি জায়গা ও সেভ করার অনুমতি দেখো।'
    }
  }
}
function wordCard(w) {
  return `<section class="box pad wordCard" id="${w.key}">
 <div class="between"><h3>${escapeText(w.word)}</h3><span class="flex wordTools"><button data-speak="${w.key}" aria-label="Listen to ${escapeText(w.word)}">${icon('wave', 19)}</button>${mark(w.key)}</span></div>
 <p>${escapeText(w.bn)}</p><div lang="en" class="example">${escapeText(w.example)}</div>
 <div class="between line"><a href="#story-${w.story}">Story ${pad(w.story)} · ${escapeText(w.title)}</a>
 <button class="outline" data-known="${w.key}" aria-pressed="${!!state.known[w.key]}">${state.known[w.key] ? icon('check', 15) + ' Learned' : 'Mark learned'}</button></div></section>`
}
function savedWords() {
  if (page !== 'bookmarks') return ''
  const words = vocabularyEntries.filter(
    (w) => state.saved[w.key] && matchesWord(w, search),
  )
  return words.length
    ? '<h3 class="wordHeading">Vocabulary</h3>' + words.map(wordCard).join('')
    : ''
}
function matchesWord(w, q) {
  const normalize = (t) => t.toLowerCase().replaceAll('’', "'")
  return normalize(
    [w.word, w.bn, w.example, w.title, w.story].join(' '),
  ).includes(normalize(q))
}
function toggleWord(key) {
  state.known[key] = !state.known[key]
  logTask('vocabulary', key, state.known[key])
  save()
}
function vocabulary() {
  const initial = byWord.get(state.lastWord)
  let offset = initial
    ? Math.floor(vocabularyEntries.indexOf(initial) / 12) * 12
    : 0
  main.innerHTML = `<div class="reader vocab"><div class="between shelf"><h2>Vocabulary</h2><small id="knownCount"></small></div><progress aria-label="Vocabulary learned" max="${vocabularyEntries.length}"></progress>
 <div class="wordSearch"><input type="search" aria-label="Search vocabulary" placeholder="শব্দ, বাংলা অর্থ বা গল্প খোঁজো"><select aria-label="Filter entries"><option value="all">All entries</option><option value="new">To learn</option><option value="known">Learned</option><option value="saved">Saved</option></select></div>
 <div id="words"></div></div>`
  const input = $('.wordSearch input'),
    filter = $('.wordSearch select')
  function show() {
    const results = vocabularyEntries.filter(
      (w) =>
        matchesWord(w, input.value.trim()) &&
        {
          all: true,
          new: !state.known[w.key],
          known: state.known[w.key],
          saved: state.saved[w.key],
        }[filter.value],
    )
    const n = vocabularyEntries.filter((w) => state.known[w.key]).length
    $('#knownCount').textContent =
      n + ' / ' + vocabularyEntries.length + ' learned'
    $('.vocab progress').value = n
    offset = Math.min(
      offset,
      Math.max(0, Math.floor((results.length - 1) / 12) * 12),
    )
    const words = results.slice(offset, offset + 12)
    const pager = (bottom) =>
      `<div class="between wordPages"><button ${bottom ? 'data-page="-12"' : 'id="earlier"'} ${!offset ? 'disabled' : ''}>${icon('back')} Previous</button><small>${offset + 1}–${offset + words.length} of ${results.length}</small><button ${bottom ? 'data-page="12"' : 'id="later"'} ${offset + 12 >= results.length ? 'disabled' : ''}>Next ${icon('arrow')}</button></div>`
    // A second pager under the list saves scrolling back up after 12 cards.
    $('#words').innerHTML = words.length
      ? pager() + words.map(wordCard).join('') + pager(true)
      : '<p class="box pad">এই তালিকায় কোনো শব্দ পাওয়া যায়নি।</p>'
    if (!words.length) return
    $('#earlier').onclick = () => {
      offset -= 12
      show()
    }
    $('#later').onclick = () => {
      offset += 12
      show()
    }
    $('#words')
      .querySelectorAll('[data-page]')
      .forEach(
        (b) =>
          (b.onclick = () => {
            offset += Number(b.dataset.page)
            show()
            $('.wordSearch').scrollIntoView()
          }),
      )
    if (!input.value && filter.value === 'all') {
      state.lastWord = words[0].key
      state.recent.vocabulary = words[0].word
      save()
    }
  }
  input.oninput = filter.onchange = () => {
    offset = 0
    show()
  }
  $('#words').addEventListener('savedchange', show)
  $('#words').onclick = (e) => {
    const button = e.target.closest('button')
    if (!button) return
    const key = button.dataset.known
    if (key) {
      toggleWord(key)
      show()
    }
  }
  show()
}

// Vocabulary cards: read the word, then its example sentence.
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-speak]')
  const w = b && byWord.get(b.dataset.speak)
  if (w) phonicsSay(w.word.replace(/…/g, '') + '. ' + w.example)
})
