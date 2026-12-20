// Phonics section: letter-sound lessons from beginner to advanced.
const phonicsLessons = phonicsData.flatMap((lessonsInLevel, level) =>
  lessonsInLevel.map((l) => ({ ...l, level })),
)
phonicsLessons.forEach((l, index) => (l.index = index))
const phonicsClips = new Set(phonicsCredits.map((c) => c[0]))
const phonicsLink = (l) => '#phonics-' + l.id
const phonicsKey = (l) => 'ph-' + l.id
const phonicsDone = (l) => !!state.done[phonicsKey(l)]
// "s.h.(e)" -> parts; brackets mark silent letters.
const phonicsParts = (w) => w.split('.')
const phonicsWord = (w) => w.replace(/[.()]/g, '')
const phonicsSpoken = (w) => phonicsWord(w).toLowerCase()

function phonicsProgress() {
  const last = phonicsLessons.find((l) => l.id === state.phonicsLast)
  const current =
    last && !phonicsDone(last)
      ? last
      : phonicsLessons.find((l) => !phonicsDone(l)) || phonicsLessons[0]
  return {
    total: phonicsLessons.length,
    done: phonicsLessons.filter(phonicsDone).length,
    unit: 'lessons',
    next: phonicsLink(current),
    label: current.t,
  }
}
let blendTimers = []
function stopLessonAudio() {
  blendTimers.forEach(clearTimeout)
  blendTimers = []
  main.querySelectorAll('.seg.lit').forEach(s => s.classList.remove('lit'))
  window.speechSynthesis?.cancel()
  phonicsAudioEl?.pause()
  phonicsAudioEl = null
}
function phonicsSay(text) {
  stopLessonAudio()
  const out = $('#phonicsStatus')
  const failed = () => {
    if (out) out.textContent = 'এই ডিভাইসে অডিও পাওয়া যায়নি। শব্দটি পড়ে বলো।'
  }
  if (!window.speechSynthesis) return failed()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = state.rate || 0.88
  u.onerror = (e) => {
    if (!['interrupted', 'canceled'].includes(e.error)) failed()
  }
  speechSynthesis.speak(u)
}
let phonicsAudioEl
// Plays a recorded clip when we have one, otherwise speaks the fallback text.
function phonicsPlay(clip, fallback) {
  stopLessonAudio()
  if (!phonicsClips.has(clip)) return fallback && phonicsSay(fallback)
  phonicsAudioEl = new Audio('/assets/phonics/' + clip + '.mp3')
  const current = phonicsAudioEl
  current.play().catch(() => {
    if (phonicsAudioEl === current && fallback) phonicsSay(fallback)
  })
}
function phonicsRow(l) {
  const key = phonicsKey(l)
  return `<div class="row phRow"><a class="grow" href="${phonicsLink(l)}"><span class="circle ${phonicsDone(l) ? 'done' : ''}">${icon(phonicsDone(l) ? 'check' : 'play', 15)}</span><div class="grow">${l.index + 1}. ${escapeText(l.t)}<small class="teacher">${l.s.map(([g, k]) => escapeText(g) + ' /' + phonicsSounds[k][0] + '/').join(' · ') || phonicsLevels[l.level][0]}</small>${page === 'notes' ? '<div class="savedNote">' + escapeText(state.notes[key]) + '</div>' : ''}</div></a>${mark(key)}</div>`
}
function phonicsSaved() {
  const items = phonicsLessons.filter((l) => {
    const key = phonicsKey(l)
    return (
      (page === 'notes' ? state.notes[key]?.trim() : state.saved[key]) &&
      [l.t, l.w, state.notes[key]]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  })
  return items.length
    ? '<section class="box"><h3 class="pad">Phonics</h3>' +
        items.map(phonicsRow).join('') +
        '</section>'
    : ''
}
function phonicsHome() {
  const { done, total, next, label } = phonicsProgress()
  const active = phonicsLessons.find((l) => phonicsLink(l) === next)
  main.innerHTML = `<section class="welcome"><div class="eyebrow">7 levels · ${done} / ${total} completed</div>
 <h1>Phonics</h1><p>অক্ষর থেকে শব্দ, শব্দ থেকে বাক্য। প্রতিটি অক্ষরের আসল শব্দ শিখে নিজে নিজে ইংরেজি পড়তে আর সঠিক উচ্চারণ করতে শেখো।</p>
 <a class="primary" href="${next}">${done === total ? 'Review' : done || state.phonicsLast ? 'Continue' : 'Start'} · ${active.index + 1} ${icon('arrow')}</a>
 <p>${escapeText(label)}</p></section>
 <div class="podFilters"><input id="phQuery" type="search" aria-label="Search phonics" placeholder="Search sounds or words… (sh, cake)"></div>
 <div id="phList"></div>
 <details class="box pad phCredits"><summary>Audio credits</summary><p>ধ্বনি ও শব্দের রেকর্ডিং Wikimedia Commons থেকে নেওয়া, প্রতিটির লাইসেন্স অনুযায়ী ব্যবহৃত। রেকর্ডিং না থাকলে ব্রাউজারের ভয়েস ব্যবহার হয়।</p><ul>${phonicsCredits.map(([, title, author, license, url]) => `<li><a href="${escapeText(url)}" target="_blank" rel="noopener">${escapeText(title.replace('File:', ''))}</a> — ${escapeText(author)}, ${escapeText(license)}</li>`).join('')}</ul></details>`
  function update() {
    const q = $('#phQuery').value.trim().toLowerCase()
    $('#phList').innerHTML =
      phonicsLevels
        .map(([name, stage, goal], i) => {
          const level = phonicsLessons.filter((l) => l.level === i)
          const matches = level.filter((l) =>
            [l.t, phonicsWord(l.w), l.x, l.s.map((s) => s[0]).join(' '), name, stage]
              .join(' ')
              .toLowerCase()
              .includes(q),
          )
          if (!matches.length) return ''
          return `<details class="box podLevel phLevel" ${q || active.level === i ? 'open' : ''}><summary>${i + 1}. ${name} · ${level.filter(phonicsDone).length} / ${level.length}<small>${stage} — ${goal}</small></summary>${matches.map(phonicsRow).join('')}</details>`
        })
        .join('') || '<p>No matching lessons</p>'
  }
  $('#phQuery').oninput = update
  update()
}
function phonicsWordHtml(w, focus) {
  return phonicsParts(w)
    .map((part) => {
      const html = escapeText(part).replace(
        /\(([^)]*)\)/g,
        '<span class="silent">$1</span>',
      )
      const plain = part.replace(/[()]/g, '').toLowerCase()
      return `<span class="seg${focus.has(plain) ? ' focus' : ''}">${html}</span>`
    })
    .join('')
}
function phonicsLesson(l) {
  const key = phonicsKey(l),
    prev = phonicsLessons[l.index - 1],
    nextL = phonicsLessons[l.index + 1]
  const [levelName, stage] = phonicsLevels[l.level]
  state.phonicsLast = l.id
  state.lastSection = 'phonics'
  state.recent.phonics = l.t
  save()
  const words = l.w.split(' ')
  const focus = new Set(
    l.s.flatMap(([g]) => g.toLowerCase().split('_')).filter(Boolean),
  )
  // Homophones sound the same, so listening quizzes cannot tell them apart.
  const sameSound = l.id === 'homophones'
  const pairs = (l.p || '').split(' ').filter(Boolean).map((p) => p.split('/'))
  const checks = [
    'প্রতিটি ধ্বনি শুনে তিনবার নিজে বলেছি',
    'শব্দগুলো জোড়া লাগিয়ে (blend) পড়েছি',
    'বাক্যটি রেকর্ড করে নিজের উচ্চারণ শুনেছি',
  ]
  const tiles = l.s.length
    ? l.s
        .map(([g, k], j) => {
          const [ipa, , keyword] = phonicsSounds[k]
          return `<div class="phTile"><b>${escapeText(g)}</b><span>/${ipa}/</span><button class="outline" data-clip="${j}">${icon('play', 14)} Sound</button><button class="outline" data-keyword="${j}">${escapeText(keyword)}</button></div>`
        })
        .join('')
    : ''
  const alphabet =
    l.id === 'abc'
      ? `<section class="box pad"><h3>A to Z</h3><div class="phAbc">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
          .split('')
          .map((c) => `<button class="outline" data-letter="${c}">${c}<small>${c.toLowerCase()}</small></button>`)
          .join('')}</div></section>`
      : ''
  main.innerHTML = `<div class="between"><a href="#phonics" class="green">${icon('back')} Phonics</a>${mark(key)}</div>
 <div class="lesson"><small>${levelName} · ${stage} · ${l.index + 1} / ${phonicsLessons.length}</small><h1>${escapeText(l.t)}</h1></div>
 <div class="grid"><div class="lessonWrap">
 ${tiles ? '<section class="box pad"><h3>Listen to the sound</h3><div class="phTiles">' + tiles + '</div></section>' : ''}
 ${alphabet}
 <section class="box pad tip"><h3 class="flex">${icon('bulb', 22)} মুখ ও জিভ</h3><p>${escapeText(l.tip)}</p></section>
 <section class="box pad"><h3>Read & blend</h3><p class="phHint">শব্দে চাপ দিলে পুরো শব্দ শুনবে। Blend চাপলে প্রতিটি অংশ আলাদা জ্বলে উঠবে, তারপর শব্দটা শুনবে।</p><div class="phWords">${words
    .map(
      (w, j) =>
        `<div class="phWord"><button class="phSay" data-word="${j}" lang="en">${phonicsWordHtml(w, focus)}</button>${w.includes('.') ? `<button class="outline" data-blend="${j}">Blend</button>` : ''}</div>`,
    )
    .join('')}</div><p id="phonicsStatus" role="status"></p></section>
 ${sameSound ? '' : `<section class="box pad"><h3>Listen & choose</h3><p>শব্দটা শুনে সঠিক বানানটি বেছে নাও।</p><button class="primary" id="phAsk">${icon('play', 15)} Play a word</button><div class="phChoices" id="phChoices"></div><p id="phResult" role="status"></p></section>
 <section class="box pad"><h3>Dictation</h3><p>শব্দটা শুনে বানান লেখো।</p><div class="phDictation"><button class="outline" id="phDictPlay">${icon('play', 15)} Listen</button><input id="phDictInput" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the word" placeholder="Type the word"><button class="primary" id="phDictCheck">Check</button></div><p id="phDictResult" role="status"></p></section>`}
 <section class="box pad"><h3>Read the sentence</h3><p lang="en" class="example">${escapeText(l.x)}</p><p id="answerTask" hidden>${escapeText(l.x)} — বাক্যটি জোরে পড়ে রেকর্ড করো।</p><div class="flex phActions"><button class="outline" id="phSentence">${icon('play', 15)} Listen</button><button class="outline" data-voice>${icon('mic')} Record yourself</button></div></section>
 <div class="between controls">${prev ? '<a href="' + phonicsLink(prev) + '">Previous</a>' : '<span></span>'}<button class="primary" id="complete">${phonicsDone(l) ? 'Mark incomplete' : nextL ? 'Complete & next' : 'Complete course'}</button>${nextL ? '<a href="' + phonicsLink(nextL) + '">Next ' + icon('arrow') + '</a>' : '<span></span>'}</div></div>
 <aside><section class="box pad"><h3>Practice checklist</h3>${checks.map((text, j) => `<label class="task"><input type="checkbox" data-check="${j}" ${state.checks[key + '-' + j] ? 'checked' : ''}>${text}</label>`).join('')}</section>
 <section class="box pad"><h3>My notes</h3><textarea aria-label="Lesson notes" placeholder="নতুন শব্দ দিয়ে নিজের বাক্য লেখো…"></textarea><small>Saved in this browser</small></section>
 ${nextL ? '<section class="box pad"><small>UP NEXT</small><a class="green" href="' + phonicsLink(nextL) + '">' + escapeText(nextL.t) + '</a></section>' : ''}</aside></div>`

  main.querySelectorAll('[data-clip]').forEach((b) => {
    const [g, k] = l.s[b.dataset.clip]
    b.onclick = () => phonicsPlay(k, phonicsSounds[k][2])
  })
  main.querySelectorAll('[data-keyword]').forEach((b) => {
    const word = phonicsSounds[l.s[b.dataset.keyword][1]][2]
    b.onclick = () => phonicsPlay('w-' + word, word)
  })
  main.querySelectorAll('[data-letter]').forEach(
    (b) => (b.onclick = () => phonicsSay(b.dataset.letter)),
  )
  main.querySelectorAll('[data-word]').forEach(
    (b) => (b.onclick = () => phonicsSay(phonicsSpoken(words[b.dataset.word]))),
  )
  main.querySelectorAll('[data-blend]').forEach(
    (b) =>
      (b.onclick = () => {
        stopLessonAudio()
        const segs = b.previousElementSibling.querySelectorAll('.seg')
        segs.forEach((s, i) => {
          blendTimers.push(setTimeout(() => {
            segs.forEach((x) => x.classList.remove('lit'))
            s.classList.add('lit')
          }, i * 450))
        })
        blendTimers.push(setTimeout(() => {
          segs.forEach((x) => x.classList.remove('lit'))
          phonicsSay(phonicsSpoken(words[b.dataset.blend]))
        }, segs.length * 450))
      }),
  )
  $('#phSentence').onclick = () => phonicsSay(l.x)

  if (!sameSound) phonicsQuiz(key, words, pairs)
  $('textarea').value = state.notes[key] || ''
  $('textarea').oninput = (e) => {
    state.notes[key] = e.target.value
    save()
  }
  main.onchange = (e) => {
    if (e.target.hasAttribute('data-check')) {
      state.checks[key + '-' + e.target.dataset.check] = e.target.checked
      save()
    }
  }
  $('#complete').onclick = () => {
    const done = (state.done[key] = !phonicsDone(l))
    logTask('phonics', key, done)
    save()
    if (done) go(nextL ? phonicsLink(nextL) : '#phonics')
    else phonicsLesson(l)
  }
}

// Listen & choose uses minimal pairs when the lesson has them, else lesson words.
function phonicsQuiz(key, words, pairs) {
  const pool = words.map(phonicsSpoken)
  let answer = ''
  $('#phAsk').onclick = () => {
    let options
    if (pairs.length) {
      options = pairs[Math.floor(Math.random() * pairs.length)].slice()
    } else {
      const others = pool.slice().sort(() => Math.random() - 0.5)
      options = others.slice(0, Math.min(3, others.length))
    }
    answer = options[Math.floor(Math.random() * options.length)]
    options.sort(() => Math.random() - 0.5)
    $('#phChoices').innerHTML = options
      .map((o) => `<button class="outline" data-choose="${escapeText(o)}" lang="en">${escapeText(o)}</button>`)
      .join('')
    $('#phResult').textContent = ''
    $('#phAsk').innerHTML = icon('play', 15) + ' Play again'
    phonicsSay(answer)
  }
  $('#phChoices').onclick = (e) => {
    const b = e.target.closest('[data-choose]')
    if (!b || !answer) return
    const right = b.dataset.choose === answer
    b.classList.add(right ? 'correct' : 'wrong')
    if (right) {
      $('#phResult').textContent = 'ঠিক! ✓ পরের শব্দের জন্য আবার Play চাপো।'
      $('#phAsk').innerHTML = icon('play', 15) + ' Next word'
      state.checks[key + '-quiz'] = (state.checks[key + '-quiz'] || 0) + 1
      save()
      answer = ''
    } else {
      $('#phResult').textContent = 'আবার শোনো, তারপর চেষ্টা করো।'
      phonicsSay(answer)
    }
  }

  let dict = ''
  const newDict = () => (dict = pool[Math.floor(Math.random() * pool.length)])
  $('#phDictPlay').onclick = () => {
    if (!dict) newDict()
    phonicsSay(dict)
  }
  $('#phDictCheck').onclick = () => {
    if (!dict) return ($('#phDictResult').textContent = 'আগে Listen চাপো।')
    const typed = $('#phDictInput').value.trim().toLowerCase()
    if (typed === dict) {
      $('#phDictResult').textContent = `ঠিক! ✓ ${dict}। পরের শব্দের জন্য Listen চাপো।`
      $('#phDictInput').value = ''
      dict = ''
    } else
      $('#phDictResult').textContent = `হয়নি। সঠিক বানান: ${dict}। আবার শুনে লেখো।`
  }
  $('#phDictInput').onkeydown = (e) => {
    if (e.key === 'Enter') $('#phDictCheck').click()
  }

}
