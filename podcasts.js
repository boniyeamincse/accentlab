const podcastLevels = [
  ['Beginner', 'Slow listening', 'বক্তার মতো করে দুটি ছোট বাক্য বলো।'],
  ['Elementary', 'Everyday stories', 'তিনটি বাক্যে ঘটনাটি নিজের মতো করে বলো।'],
  [
    'Intermediate',
    'American expressions',
    'আজকের কথাটি দিয়ে নিজের জীবনের একটি ঘটনা বলো।',
  ],
  [
    'Upper intermediate',
    'Natural conversation',
    'দুই বক্তার কথার সারাংশ ৪৫ সেকেন্ডে বলো।',
  ],
  [
    'Advanced',
    'Fluent speech',
    'বক্তার একটি উদাহরণ ব্যাখ্যা করে নিজের উদাহরণ দাও।',
  ],
  [
    'Mastery',
    'Deep dives and interviews',
    'দুই মিনিটে মূল বক্তব্য, প্রমাণ আর তোমার মতামত বলো।',
  ],
]
const episodes = podcastData.map(
  ([id, time, host, title, topic, word, bn], index) => ({
    id,
    time,
    host,
    title,
    topic,
    word,
    bn,
    index,
    level: Math.floor(index / 50),
    group: Math.floor(index / 10),
  }),
)
const podcastLink = (ep) => '#podcast-' + ep.id
const podcastKey = (ep) => listeningByVideo.get(ep.id) ?? 'pod-' + ep.id
const podcastDone = (ep) => !!state.done[podcastKey(ep)]
function podcastProgress() {
  const last = episodes.find((ep) => ep.id === state.podcastLast)
  const current =
    last && !podcastDone(last)
      ? last
      : episodes.find((ep) => !podcastDone(ep)) || episodes[0]
  return {
    total: episodes.length,
    done: episodes.filter(podcastDone).length,
    unit: 'episodes',
    next: podcastLink(current),
    label: current.title,
  }
}
function podcastRow(ep) {
  const key = podcastKey(ep)
  return `<div class="row podRow"><a class="grow" href="${podcastLink(ep)}"><span class="circle ${podcastDone(ep) ? 'done' : ''}">${icon(podcastDone(ep) ? 'check' : 'play', 15)}</span><div class="grow">${ep.index + 1}. ${escapeText(ep.title)}<small class="teacher">${escapeText(ep.host)} · ${ep.time}</small>${page === 'notes' ? '<div class="savedNote">' + escapeText(state.notes[key]) + '</div>' : ''}</div></a>${mark(key)}</div>`
}
function podcastSaved() {
  const items = episodes.filter((ep) => {
    const key = podcastKey(ep)
    // Shared videos already appear under Listening.
    return (
      typeof key === 'string' &&
      (page === 'notes' ? state.notes[key]?.trim() : state.saved[key]) &&
      [ep.title, ep.host, ep.topic, state.notes[key]]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  })
  return items.length
    ? '<section class="box"><h3 class="pad">Podcasts</h3>' +
        items.map(podcastRow).join('') +
        '</section>'
    : ''
}
function podcastHome() {
  const { done, total, next, label } = podcastProgress()
  const active = episodes.find((ep) => podcastLink(ep) === next)
  const hosts = [...new Set(episodes.map((ep) => ep.host))]
  main.innerHTML = `<section class="welcome"><div class="eyebrow">6 levels · ${done} / ${total} completed</div>
 <h1>American Podcasts</h1><p>ছোট অনুশীলন দিয়ে শুরু করো। ধীরে ধীরে স্বাভাবিক গতির আলাপ আর দীর্ঘ সাক্ষাৎকারে যাও।</p>
 <a class="primary" href="${next}">${done === total ? 'Review' : done || state.podcastLast ? 'Continue' : 'Start'} · ${active.index + 1} ${icon('arrow')}</a>
 <p>${escapeText(label)} · ${active.time}</p></section>
 <div class="podFilters"><input id="podQuery" type="search" aria-label="Search episodes" placeholder="Search episodes or words…"><select id="podHost" aria-label="Podcast channel"><option value="">All channels</option>${hosts.map((h) => '<option>' + escapeText(h) + '</option>').join('')}</select></div>
 <div id="podList"></div>`
  function update() {
    const q = $('#podQuery').value.trim().toLowerCase(),
      host = $('#podHost').value
    $('#podList').innerHTML =
      podcastLevels
        .map(([name, focus], i) => {
          const level = episodes.filter((ep) => ep.level === i)
          const matches = level.filter(
            (ep) =>
              (!host || ep.host === host) &&
              [
                ep.title,
                ep.host,
                ep.topic,
                ep.word,
                ep.bn,
                podcastGroups[ep.group][0],
                ep.index + 1,
              ]
                .join(' ')
                .toLowerCase()
                .includes(q),
          )
          if (!matches.length) return ''
          return `<details class="box podLevel" ${q || host || active.level === i ? 'open' : ''}><summary>${i + 1}. ${name} · ${level.filter(podcastDone).length} / ${level.length}<small>${focus}</small></summary>${matches.map((ep, j) => (matches[j - 1]?.group !== ep.group ? '<h3>' + escapeText(podcastGroups[ep.group][0]) + '</h3>' : '') + podcastRow(ep)).join('')}</details>`
        })
        .join('') || '<p>No matching episodes</p>'
  }
  $('#podQuery').oninput = update
  $('#podHost').onchange = update
  update()
}
function podcastLesson(ep) {
  const key = podcastKey(ep),
    prev = episodes[ep.index - 1],
    nextEp = episodes[ep.index + 1]
  const [unit, phrase, meaning, question] = podcastGroups[ep.group]
  const [level, , task] = podcastLevels[ep.level]
  state.podcastLast = ep.id
  state.lastSection = 'podcasts'
  state.recent.podcasts = ep.title
  save()
  const checks = [
    'লেখা না দেখে শুনেছি',
    '১০ সেকেন্ডের একটি অংশ তিনবার একই ছন্দে বলেছি',
    'নিজের উত্তর রেকর্ড করে শুনেছি',
  ]
  main.innerHTML = `<div class="between"><a href="#podcasts" class="green">${icon('back')} Podcasts</a>${mark(key)}</div>
 <div class="lesson"><small>${level} · ${escapeText(unit)} · ${ep.index + 1} / ${episodes.length}</small><h1>${escapeText(ep.title)}</h1><div class="meta">${escapeText(ep.host)} · ${ep.time}</div><p>${escapeText(ep.topic)}</p></div>
 <div class="grid"><div class="lessonWrap">
 <section class="box"><iframe title="Podcast episode" allow="encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${ep.id}?rel=0"></iframe><div class="pad"><a class="green" href="https://www.youtube.com/watch?v=${ep.id}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></section>
 <section class="box pad"><h3>Words to practice</h3><p><b>${escapeText(ep.word)}</b> — ${escapeText(ep.bn)}</p><p><b>${escapeText(phrase)}</b> — ${escapeText(meaning)}</p>
 <h3>Listen & respond</h3><p>${escapeText(question)}</p><p>“${escapeText(ep.topic)}” নিয়ে কোন তথ্যটি মনে আছে?</p>
 <h3>Shadow & speak</h3><p>১০ সেকেন্ড শুনে থামাও। বক্তার জোর আর বিরতি মিলিয়ে তিনবার বলো।</p>
 <p id="answerTask">${escapeText(ep.title)} — ${task}</p>
 <button class="outline line" data-voice>${icon('mic')} Record your summary</button></section>
 <div class="between controls">${prev ? '<a href="' + podcastLink(prev) + '">Previous</a>' : ''}<button class="primary" id="complete">${podcastDone(ep) ? 'Mark incomplete' : nextEp ? 'Complete & next' : 'Complete episode'}</button>${nextEp ? '<a href="' + podcastLink(nextEp) + '">Next ' + icon('arrow') + '</a>' : ''}</div></div>
 <aside><section class="box pad"><h3>Practice checklist</h3>${checks.map((text, j) => `<label class="task"><input type="checkbox" data-check="${j}" ${state.checks[ep.id + '-' + j] ? 'checked' : ''}>${text}</label>`).join('')}</section>
 <section class="box pad"><h3>My notes</h3><textarea aria-label="Episode notes" placeholder="নতুন শব্দ দিয়ে নিজের বাক্য লেখো…"></textarea><small>Saved in this browser</small>${typeof key === 'number' ? '<a class="green line" href="' + link(key) + '">Shared with Listening</a>' : ''}</section>
 ${nextEp ? '<section class="box pad"><small>UP NEXT</small><a class="green" href="' + podcastLink(nextEp) + '">' + escapeText(nextEp.title) + '</a></section>' : ''}</aside></div>`
  $('textarea').value = state.notes[key] || ''
  $('textarea').oninput = (e) => {
    state.notes[key] = e.target.value
    save()
  }
  main.onchange = (e) => {
    if (e.target.hasAttribute('data-check')) {
      state.checks[ep.id + '-' + e.target.dataset.check] = e.target.checked
      save()
    }
  }
  $('#complete').onclick = () => {
    const done = (state.done[key] = !podcastDone(ep))
    logTask('podcasts', key, done)
    if (typeof key === 'number') logTask('listening', key, done)
    save()
    if (done) location.hash = nextEp ? podcastLink(nextEp) : '#podcasts'
    else podcastLesson(ep)
  }
}
