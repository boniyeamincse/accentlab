# AccentLab

[AI implementation plan](PROJECT_PLAN.md) · [Word copy](PROJECT_PLAN.docx) · [Podcast plan](docs/PODCAST_PLAN.md) ([Word](docs/PODCAST_PLAN.docx)) · [Podcast hosts](docs/PODCAST_HOSTS.md) ([Word](docs/PODCAST_HOSTS.docx))

English has 24 introductory lessons. Accent has 239 steps with 140 videos and 99 practice tasks. Listening has 100 more videos in 10 modules. videos.csv follows the viewing order of Accent and then Listening. Each Accent module closes with a mentor video. The route numbers are permanent identifiers, so use Next to follow the sequence.

Open #stories to resume or #story-1 to start the 100 short stories. Tap a highlighted phrase for its Bengali meaning and another example. Next story marks a story read. Use the selector to browse without marking. Listen uses the device's speech synthesis voice.

 No database, secrets or paid service is needed. Notes and progress stay in the current browser and origin. Download any recording before closing the recorder.

## Dashboard

The root and #home open the dashboard. #learn lists all enabled sections. On mobile, open Saved to switch between bookmarks and notes. #vocabulary has 300 entries from stories.js, searchable in English or Bengali. #settings changes the optional name, daily goal (30 minutes by default) and synthesized speech speed. Time counts visible learning pages, including time spent reading without interaction. One completed activity per local calendar day maintains the streak. These statistics start with this release.

### Add a section

Edit sections.js to reorder cards, hide one with `enabled: false`, or add an object like the one below. Use a unique id and hash route. A render function is needed only when a page does not already exist. getProgress is optional and returns the current counts, unit name, resume URL and next task label. Add new offline files to build.mjs and sw.js.

```js
{
  id: 'grammar', title: 'Grammar', icon: 'book', color: '#087562',
  description: 'Practice grammar in context.', route: '#grammar', enabled: true,
  render(main) { main.textContent = 'Grammar practice' }
}
```

## Podcast directory

Open /podcasts and choose Beginner (195), Intermediate (270), or Advanced (390). Listening Time has a separate track for longer stories. The 40 shows contribute 855 distinct YouTube links, including 105 American English Podcast episodes at /host-shana. The 100 videos shared with Listening and 15 shared with Accent use the same progress, notes and bookmarks. The directory and practice prompts work offline. Playback uses YouTube online.

Edit podcasts.csv, then run `python3 scripts/build-podcasts.py` before `node build.mjs`. Keep YouTube IDs stable. Number Order from 1 within each Host and Category pair. Add show profiles to podcast-hosts.js. The source roster in data/podcast-hosts.csv tracks the original survey and all four waves. The CEFR labels and speech speeds are estimates. YouTube oEmbed metadata was checked for the 855 selections. Full listening and guest accent review remain open.

Wave 3 adds 15 selections each from 11 advanced shows, including talks, short excerpts and full interviews. The How I Built This track uses 10 links from the show and 5 from [NPR’s official playlist](https://www.youtube.com/playlist?list=PLp-wXwmbv3z-1f-IDSSMABEEms7zLHPN7). Use the episode’s YouTube link for the exact source. The Bengali prompts and bilingual examples are original practice material.

Wave 4 adds 165 lessons across 11 advanced shows. NPR includes the [Life Kit explainers](https://www.youtube.com/playlist?list=PLp-wXwmbv3z-0atHi9lnjEL5e4J4wyH6v) and [interviews](https://www.youtube.com/playlist?list=PLp-wXwmbv3z8j7sBQtW8hNLBi8dtFyXrJ). The [review sheet](data/podcast-review-w4.csv) holds 105 additional links from the seven shows flagged in the original survey. They are excluded from the app and progress totals. The empty columns are for listening checks, suitable time ranges and reviewer names.

## Listening path

Open #listening or start at #lesson-240. Use the module selector to skip to a topic. The new lessons use separate progress from Accent and share notes and bookmarks. See listening.csv for the 100 new links in order. The spoken example in each lesson is a practice prompt, not a transcript. Local exercises remain available offline but video playback requires a connection.

- 01–02 • [VOA Learning English](https://learningenglish.voanews.com/p/5644.html) beginner situations.
- 03–04 • [English with Jennifer](https://www.englishwithjennifer.com/) reading and retelling.
- 05 • English with Kim and Speak English With Vanessa listening and dictation.
- 06–10 • [American English Podcast](https://americanenglishpodcast.com/about-me/) hosted by Shana. Expressions, everyday topics, stories and culture. Selection is based on channel, host and episode information. Individual guest voices and audio clips have not been exhaustively checked.

## Local preview

Run these commands from the project directory with Node.js 22 and Python 3.

```sh
node build.mjs
python3 -m http.server 39306 --bind 127.0.0.1 --directory dist
```

Pages use clean paths such as /english and /podcasts; old /#english links redirect automatically. The Python server has no fallback, so open the root URL first and let the service worker handle direct paths. Vercel rewrites them to index.html.

Open http://127.0.0.1:39306/ and wait for the offline-ready message in Install AccentLab. Run the build again after editing files. Use the Update button when a new version is ready. The build recreates dist.

## Vercel

Extract the ZIP first. Import the project root containing vercel.json into Vercel or run `npx vercel` from that directory for a preview. Use Other as framework, `node build.mjs` for Build Command and `dist` for Output Directory. Configuration is included. Do not upload the ZIP as a static page. Verify the preview before running `npx vercel --prod`. Use the stable production URL for student progress.

## Installation

Android users can open the HTTPS site in Chrome and use Install app or Add to Home screen. On iPhone or iPad use Safari, Share, Add to Home Screen. Use a supporting desktop browser's install control. Local lessons and quizzes work offline after the initial cache finishes. YouTube requires a connection. Speech synthesis varies by device. Microphone features need permission on HTTPS or localhost.

## Browser smoke test

With the local preview running, use Node and Playwright in a development environment.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/smoke.cjs
node tests/podcasts.cjs
node tests/phonics.cjs
node tests/audit.cjs
node tests/app.cjs
```

Set CHROMIUM_PATH to an existing Chromium executable to skip the browser download. BASE_URL overrides the test URL. The test uses an isolated browser context and a simulated microphone.

## Backup

Progress lives in the browser. Settings → Download backup saves a JSON file. Restore backup checks the file and asks before replacing existing progress. Unknown paths open the home page.

## Phonics

The Phonics card (first on the home page) has 7 levels and 60 lessons, from letter sounds to advanced spelling patterns, ending with a sound clinic for common Bangla-speaker errors. Each lesson has sound tiles, a Bangla mouth tip, blending, a listen-and-choose quiz, dictation, a sentence to record, a checklist and notes.

Sound and keyword recordings come from Wikimedia Commons (CC BY-SA 3.0, CC0 and public domain); credits are listed in the app under Phonics → Audio credits and in phonics-audio.js. Run `node scripts/fetch-phonics-audio.mjs` to refetch them. Words without a recording use the browser voice. Test with `node tests/phonics.cjs`.

## FM Radio

The FM Radio card plays 9 live American talk and news stations (NPR member stations, C-SPAN Radio, Bloomberg Radio) for real-speed listening. Streams belong to the stations; AccentLab only plays their public HTTPS streams. Stream URLs come from the open Radio Browser directory; if one stops working the player asks Radio Browser for a fresh URL by station ID. Each station shows its local time, and overnight NPR stations are flagged because they often carry BBC World Service. Listening time counts toward the daily goal (10 minutes, 5 for the daily plan) and the radio keeps playing with a mini player while you study elsewhere. `node tests/radio.cjs` needs internet. Chromium test builds lack AAC, so the test uses an MP3 station.

## Reading and Speaking

Open #reading for the 100-story library grouped by topic. #stories resumes the reader. Open #speaking for 120 speaking tasks across six levels (24 English lesson tasks and 96 standalone prompts in speaking.js) with separate practice progress.
