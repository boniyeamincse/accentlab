const readingTopics = [
  'Everyday basics',
  'Around town',
  'Work & home',
  'People & plans',
  'Ideas & decisions',
]
function readStory(hash) {
  const requested = Number(hash.slice(6))
  const active = stories[requested - 1]
    ? requested
    : stories[state.story - 1]
      ? state.story
      : 1
  state.story = active
  state.read ??= {}
  save()
  if (hash !== 'story-' + active)
    history.replaceState(null, '', '#story-' + active)
  const [title, text, terms] = stories[active - 1]
  const readCount = stories.filter((_, i) => state.read[i + 1]).length
  const topic = readingTopics[Math.floor((active - 1) / 20)]
  const choices = stories
    .map(
      ([name], i) =>
        `<option value="${i + 1}" ${i + 1 === active ? 'selected' : ''}>${state.read[i + 1] ? '✓ ' : ''}${pad(i + 1)} · ${escapeText(name)}</option>`,
    )
    .join('')
  // Split on literal matches. Keep punctuation and casing from the story.
  const spans = terms
    .map(([phrase], idx) => {
      const start = text.toLowerCase().indexOf(phrase.toLowerCase())
      return { start, end: start + phrase.length, idx }
    })
    .sort((a, b) => a.start - b.start)
  let offset = 0,
    body = ''
  for (const { start, end, idx } of spans) {
    body +=
      escapeText(text.slice(offset, start)) +
      `<button class="phrase" data-word="${idx}">${escapeText(text.slice(start, end))}</button>`
    offset = end
  }
  body += escapeText(text.slice(offset))
  main.innerHTML = `<div class="reader">
 <a class="green" href="#reading">${icon('back', 16)} Reading</a><div class="between shelf"><h2>Daily stories</h2><small>${readCount} / ${stories.length} read</small></div>
 <progress aria-label="Stories read" max="${stories.length}" value="${readCount}"></progress>
 <div class="between picker"><select id="choose" aria-label="Choose a story">${choices}</select><button class="outline" id="read">${icon(state.read[active] ? 'check' : 'book')}${state.read[active] ? 'Read' : 'Mark read'}</button></div>
 <article class="box"><div class="chapter"><div class="between"><small>STORY ${pad(active)} / ${stories.length} · ${topic}</small><button class="listen" data-listen="story">${icon('play', 14)} Listen</button></div>
 <h1 lang="en">${escapeText(title)}</h1><p lang="en" class="prose">${body}</p>
 <div class="between line"><span class="muted">অর্থ দেখতে রঙিন অংশে চাপ দাও।</span><button class="green" data-voice>${icon('mic')} Read aloud</button></div>
 </div></article>
 <h2>Words & phrases</h2>
 <div class="box lexicon">${terms.map(([phrase, bn, sample], i) => `<section class="entry" tabindex="-1" id="word${i}"><div class="between"><h3 lang="en">${escapeText(phrase)}</h3><button class="listen" data-listen="${i}" aria-label="Listen to example ${i + 1}">${icon('play', 14)} Listen</button></div><p>${escapeText(bn)}</p><div lang="en" class="example">${escapeText(sample)}</div></section>`).join('')}</div>
 <div class="box pad tip"><h3>Now tell it your way</h3><p>গল্পটা না দেখে নিজের ভাষায় বলো। তিনটি নতুন শব্দ বা ফ্রেজ দিয়ে তোমার জীবনের একটি ঘটনা রেকর্ড করো।</p><button class="green line" data-voice>${icon('mic')} Record your story</button></div>
 <div class="between controls">${active > 1 ? `<a href="#story-${active - 1}">${icon('back')} Previous</a>` : '<span></span>'}<button class="primary" id="advance">${active === stories.length ? 'Finish & review' : 'Next story'} ${icon('arrow')}</button></div></div>`
  $('#choose').onchange = (e) => (location.hash = 'story-' + e.target.value)
  $('#read').onclick = () => {
    state.read[active] = !state.read[active]
    logTask('reading',active,state.read[active])
    window.speechSynthesis?.cancel()
    readStory(location.hash.slice(1))
  }
  $('#advance').onclick = () => {
    state.read[active] = true
    logTask('reading',active,true)
    save()
    const firstUnread = stories.findIndex((_, i) => !state.read[i + 1])
    location.hash =
      'story-' +
      (active < stories.length
        ? active + 1
        : firstUnread < 0
          ? 1
          : firstUnread + 1)
  }
  document.querySelectorAll('[data-word]').forEach(
    (b) =>
      (b.onclick = () => {
        const target = $('#word' + b.dataset.word)
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'center' })
      }),
  )
  let playing = null
  document.querySelectorAll('[data-listen]').forEach(
    (b) =>
      (b.onclick = () => {
        const synth = window.speechSynthesis
        const unavailable = () => {
          b.textContent = 'অডিও নেই'
        }
        if (!synth) return unavailable()
        const stop = playing === b
        if (playing) playing.innerHTML = icon('play', 14) + ' Listen'
        playing = null
        synth.cancel()
        if (stop) return
        const key = b.dataset.listen
        const voice = new SpeechSynthesisUtterance(
          key === 'story' ? text : terms[key][0] + '. ' + terms[key][2],
        )
        voice.lang = 'en-US'
        voice.rate = state.rate || 0.88
        playing = b
        b.textContent = 'Stop'
        voice.onend = () => {
          if (playing === b) {
            playing = null
            b.innerHTML = icon('play', 14) + ' Listen'
          }
        }
        voice.onerror = (e) => {
          if (playing === b && !['canceled', 'interrupted'].includes(e.error)) {
            playing = null
            unavailable()
          }
        }
        synth.speak(voice)
      }),
  )
}
