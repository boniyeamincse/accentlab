const podcastLevels = [
  ['Beginner', 'Slow listening', 'বক্তার মতো করে দুটি ছোট বাক্য বলো।'],
  ['Elementary', 'Everyday stories', 'তিনটি বাক্যে ঘটনাটি নিজের মতো করে বলো।'],
  [
    'Intermediate',
    'American expressions',
    'আজকের বিষয়ের সঙ্গে নিজের অভিজ্ঞতা মিলিয়ে বলো।',
  ],
  [
    'Upper intermediate',
    'Natural conversation',
    'যা শুনলে তার সারাংশ ৪৫ সেকেন্ডে বলো।',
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
const podcastLink = (ep) => '#podcast-' + ep.id
const podcastKey = (ep) => lessonByVideo.get(ep.id) ?? 'pod-' + ep.id
const podcastDone = (ep) => !!state.done[podcastKey(ep)]
const episodes = podcastData.map(
  (
    [
      id,
      time,
      host,
      title,
      topic,
      word,
      bn,
      speaker,
      category,
      cefr,
      tag,
      order,
      group,
    ],
    index,
  ) => ({
    id,
    time,
    host,
    title,
    topic,
    word,
    bn,
    speaker,
    category,
    cefr,
    tag,
    order,
    group,
    index,
    level: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(cefr),
  }),
)
const podcastTracks = podcastBands.flatMap(([category]) =>
  podcastHosts.flatMap((host) => {
    const items = episodes
      .filter((e) => e.speaker === host.id && e.category === category)
      .sort((a, b) => a.order - b.order)
    if (!items.length) return []
    const minutes = Math.round(
      items.reduce(
        (sum, e) =>
          sum + e.time.split(':').reduce((n, v) => 60 * n + Number(v), 0),
        0,
      ) /
        60 /
        items.length,
    )
    const range = [...new Set(items.map((e) => e.cefr))].join('–')
    const route =
      '#host-' +
      host.id +
      (host.id === 'time' && category === 'intermediate' ? '-stories' : '')
    return [{ ...host, category, items, minutes, range, route }]
  }),
)
const trackFor = (ep) => podcastTracks.find((t) => t.items.includes(ep))
const firstOpen = (t) => t.items.find((e) => !podcastDone(e))
function podcastProgress(category) {
  const tracks = category ? podcastTracks.filter(t => t.category === category) : podcastTracks
  const last = episodes.find(e => e.id === state.podcastLast && (!category || e.category === category))
  const current =
    (last && (!podcastDone(last) ? last : firstOpen(trackFor(last)))) ||
    tracks.map(firstOpen).find(Boolean) ||
    tracks[0].items[0]
  return {
    total: episodes.length,
    done: episodes.filter(podcastDone).length,
    unit: 'episodes',
    next: podcastLink(current),
    label: trackFor(current).name + ' · ' + current.title,
  }
}
function podcastRow(ep) {
  const key = podcastKey(ep)
  return `<div class="row podRow"><a class="grow" href="${podcastLink(ep)}"><span class="circle ${podcastDone(ep) ? 'done' : ''}">${icon(podcastDone(ep) ? 'check' : 'play', 15)}</span><div class="grow">${ep.order}. ${escapeText(ep.title)}<small class="teacher">${escapeText(ep.host)} · ${ep.cefr} · ${ep.tag} · ${ep.time}</small>${page === 'notes' ? '<div class="savedNote">' + escapeText(state.notes[key]) + '</div>' : ''}</div></a>${mark(key)}</div>`
}
function podcastSaved() {
  const items = episodes.filter((ep) => {
    const key = podcastKey(ep)
    // Shared videos already appear under Listening or Accent.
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
function podcastMatches(ep, q) {
  const t = trackFor(ep)
  return [
    t.name,
    t.show,
    ep.host,
    ep.title,
    ep.topic,
    ep.word,
    ep.bn,
    ep.tag,
    ep.cefr,
    ...podcastGroups[ep.group].slice(0, 3),
  ]
    .join(' ')
    .toLowerCase()
    .includes(q)
}
function speakerInfo(t) {
  return `<div class="podIdentity"><span style="background:${t.color}">${t.initials}</span><div><strong>${t.show}</strong><small>${t.name}</small></div></div>
 <p>${t.bio}</p><small>${t.range} · American English · ${t.speed} গতি · গড়ে ${t.minutes} মিনিট</small>`
}
function podcastHome(band) {
  const category = Array.isArray(band)
    ? band[0]
    : state.podcastBand ||
      episodes.find((e) => e.id === state.podcastLast)?.category ||
      'beginner'
  const current = podcastBands.find((b) => b[0] === category) || podcastBands[0]
  state.podcastBand = current[0]
  save()
  const tracks = podcastTracks.filter((t) => t.category === current[0])
  const { done, total, next, label } = podcastProgress(current[0])
  const items = tracks.flatMap(t => t.items)
  const action = items.every(podcastDone) ? 'Review'
    : items.some(e => podcastDone(e) || e.id === state.podcastLast) ? 'Continue' : 'Start'
  const tags = [...new Set(tracks.flatMap((t) => t.items.map((e) => e.tag)))]
  main.innerHTML = `<section class="welcome podWelcome"><div class="eyebrow">${done} / ${total} completed</div><h1>American Podcasts</h1>
 <a class="primary" href="${next}">${action} · ${current[1]} ${icon('arrow')}</a><p>${escapeText(label)}</p></section>
 <div class="podTabs">${podcastBands
   .map(([id, name, level]) => {
     const list = episodes.filter((ep) => ep.category === id)
     return `<a href="#podcasts-${id}" ${id === current[0] ? 'aria-current="page"' : ''}>${name}<small>${level} · ${list.filter(podcastDone).length}/${list.length}</small></a>`
   })
   .join('')}</div>
 <h2>${current[3]}</h2><p>${current[4]}</p>${current[0] === 'advanced' ? '<small class="podNotice">স্তরগুলো আনুমানিক। সব অতিথির উচ্চারণ যাচাই করা হয়নি। অনুকরণের জন্য উপস্থাপকের কথার অংশ বেছে নাও।</small>' : ''}
 <div class="podTags">${tags.map((tag) => `<button aria-pressed="false">${tag}</button>`).join('')}</div>
 <div class="podFilters"><input id="podQuery" type="search" aria-label="Search all levels" placeholder="সব স্তরে বক্তা, পর্ব বা শব্দ খোঁজো…"></div>
 <div id="podList"></div>`
  let tag = ''
  function update() {
    const q = $('#podQuery').value.trim().toLowerCase()
    if (q) {
      const matches = podcastTracks.flatMap((t) =>
        t.items.filter((e) => podcastMatches(e, q)),
      )
      $('#podList').innerHTML = matches.length
        ? '<section class="box"><h3 class="pad">All levels · ' +
          matches.length +
          '</h3>' +
          matches.map(podcastRow).join('') +
          '</section>'
        : '<p>No matching episodes</p>'
      return
    }
    const match = (t) => t.items.some((e) => e.tag === tag)
    $('#podList').innerHTML =
      '<div class="podCards">' +
      [...tracks]
        .sort((a, b) => Number(match(b)) - Number(match(a)))
        .map((t) => {
          const count = t.items.filter(podcastDone).length
          return `<a class="box pad podCard ${match(t) ? 'podMatch' : ''}" href="${t.route}">${speakerInfo(t)}<div class="between"><b>${count} / ${t.items.length} episodes</b>${icon('arrow')}</div><progress value="${count}" max="${t.items.length}" aria-label="${t.show}"></progress></a>`
        })
        .join('') +
      '</div>'
  }
  $('.podTags').onclick = (e) => {
    const button = e.target.closest('button')
    if (!button) return
    tag = tag === button.textContent ? '' : button.textContent
    for (const b of $('.podTags').children)
      b.setAttribute('aria-pressed', b.textContent === tag)
    $('#podQuery').value = ''
    update()
  }
  $('#podQuery').oninput = () => {
    tag = ''
    for (const b of $('.podTags').children) b.setAttribute('aria-pressed', 'false')
    update()
  }
  update()
}
function podcastHostPage(t) {
  state.podcastBand = t.category
  save()
  const first = firstOpen(t) || t.items[0]
  const limit = t.id === 'time' && t.category === 'beginner' ? 40 : 50
  const band = podcastBands.findIndex((b) => b[0] === t.category)
  const suggest = podcastTracks.filter(
    (o) => o !== t && o.category === t.category,
  )
  const next = podcastTracks.find(
    (o) => o.category === podcastBands[band + 1]?.[0],
  )
  main.innerHTML = `<a class="green" href="#podcasts-${t.category}">${icon('back')} Podcasts · ${podcastBands[band][1]}</a>
 <div class="grid podHost"><div class="lessonWrap"><section class="box pad">${speakerInfo(t)}<p>${t.tip}</p>${t.category === 'advanced' ? '<small>সাক্ষাৎকারে অতিথির উচ্চারণ ভিন্ন হতে পারে।</small>' : ''}
 <a class="primary" href="${podcastLink(first)}">${firstOpen(t) ? 'Continue' : 'Review'} · ${first.order} ${icon('arrow')}</a>
 <a class="green line" href="https://www.youtube.com/@${t.handle}" target="_blank" rel="noopener">YouTube channel ↗</a></section>
 <section class="box"><h3 class="pad">Episodes · ${t.items.filter(podcastDone).length} / ${t.items.length}</h3>${t.items.slice(0, limit).map(podcastRow).join('')}
 ${t.items.length > limit ? `<details class="podLevel" ${first.order > limit ? 'open' : ''}><summary>More · ${t.items.length - limit} episodes</summary>${t.items.slice(limit).map(podcastRow).join('')}</details>` : ''}</section></div>
 <aside><section class="box pad"><h3>Same level</h3>${suggest.map((o) => `<a class="green line" href="${o.route}">${o.show}</a>`).join('')}</section>
 ${next ? `<section class="box pad"><h3>Next level</h3><a class="green line" href="${next.route}">${next.show} ${icon('arrow')}</a></section>` : ''}</aside></div>`
}
function podcastLesson(ep) {
  const track = trackFor(ep),
    key = podcastKey(ep),
    prev = track.items[ep.order - 2],
    nextEp = track.items[ep.order]
  const [unit, phrase, meaning, question] = podcastGroups[ep.group]
  const [level, , task] = podcastLevels[ep.level]
  state.podcastBand = track.category
  state.podcastHost = track.id
  state.podcastLast = ep.id
  state.lastSection = 'podcasts'
  state.recent.podcasts = track.name + ' · ' + ep.title
  save()
  const checks = [
    'লেখা না দেখে শুনেছি',
    '১০ সেকেন্ডের একটি অংশ তিনবার একই ছন্দে বলেছি',
    'নিজের উত্তর রেকর্ড করে শুনেছি',
  ]
  main.innerHTML = `<div class="between"><a href="${track.route}" class="green">${icon('back')} ${track.show}</a>${mark(key)}</div>
 <div class="lesson"><small>${level} · ${escapeText(unit)} · ${ep.order} / ${track.items.length}</small><h1>${escapeText(ep.title)}</h1><div class="meta">${escapeText(ep.host)} · ${ep.cefr} · ${ep.tag} · ${ep.time}</div><p>${escapeText(ep.topic)}</p></div>
 <div class="grid"><div class="lessonWrap">
 <section class="box"><iframe title="Podcast episode" allow="encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${ep.id}?rel=0"></iframe><div class="pad"><a class="green" href="https://www.youtube.com/watch?v=${ep.id}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></section>
 <section class="box pad"><h3>Words to practice</h3><p><b>${escapeText(ep.word)}</b> — ${escapeText(ep.bn)}</p><p><b>${escapeText(phrase)}</b> — ${escapeText(meaning)}</p>
 ${ep.category === 'advanced' && ep.time.split(':').reduce((n, v) => n * 60 + Number(v), 0) >= 1800 ? '<p>প্রতি ১০ মিনিট পর থামো। একটি মূল কথা আর একটি উদাহরণ নিজের ভাষায় বলো। পরের বার কোথা থেকে শুনবে তা নোটে লিখে রাখো।</p>' : ''}
 <h3>Listen & respond</h3><p>${escapeText(question)}</p><p>“${escapeText(ep.topic)}” নিয়ে কোন তথ্যটি মনে আছে?</p>
 <h3>Shadow & speak</h3><p>১০ সেকেন্ড শুনে থামাও। বক্তার জোর আর বিরতি মিলিয়ে তিনবার বলো।</p>
 <p id="answerTask">${escapeText(ep.title)} — ${task}</p>
 <button class="outline line" data-voice>${icon('mic')} Record your summary</button></section>
 <div class="between controls">${prev ? '<a href="' + podcastLink(prev) + '">Previous</a>' : ''}<button class="primary" id="complete">${podcastDone(ep) ? 'Mark incomplete' : nextEp ? 'Complete & next' : 'Complete episode'}</button>${nextEp ? '<a href="' + podcastLink(nextEp) + '">Next ' + icon('arrow') + '</a>' : ''}</div></div>
 <aside><section class="box pad"><h3>Practice checklist</h3>${checks.map((text, j) => `<label class="task"><input type="checkbox" data-check="${j}" ${state.checks[ep.id + '-' + j] ? 'checked' : ''}>${text}</label>`).join('')}</section>
 <section class="box pad"><h3>My notes</h3><textarea aria-label="Episode notes" placeholder="নতুন শব্দ দিয়ে নিজের বাক্য লেখো…"></textarea><small>Saved in this browser</small>${typeof key === 'number' ? '<a class="green line" href="' + link(key) + '">Shared with ' + (lessons[key].listening ? 'Listening' : 'Accent') + '</a>' : ''}</section>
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
    if (typeof key === 'number')
      logTask(lessons[key].listening ? 'listening' : 'accent', key, done)
    save()
    if (done) go(nextEp ? podcastLink(nextEp) : track.route)
    else podcastLesson(ep)
  }
}
