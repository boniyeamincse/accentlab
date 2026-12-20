const prefix = 'accentlab-shell-'
const cacheName = prefix + 'v1'
const files = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './podcast-data.js',
  './phonics-audio.js',
  './phonics-data.js',
  './phonics.js',
  './podcasts.js',
  './sections.js',
  './dashboard.js',
  './mentors.js',
  './listening.js',
  './stories.js',
  './reader.js',
  './english.js',
  './speaking.js',
  './course.js',
  './manifest.webmanifest',
  ...[
    'font.woff2',
    'bn.woff2',
    'headphones.svg',
    'study.svg',
    'author.jpg',
    'icon-180.png',
    'icon-192.png',
    'icon-512.png',
    'icon-mask.png',
  ].map((x) => './assets/' + x),
  // build.mjs fills in the phonics clips.
  /* phonics audio */
]
self.addEventListener('install', (e) =>
  e.waitUntil(caches.open(cacheName).then((c) => c.addAll(files))),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith(prefix) && k !== cacheName) await caches.delete(k)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin)
    return
  e.respondWith(
    (async () => {
      const cache = await caches.open(cacheName)
      if (r.mode === 'navigate')
        return (await cache.match('./index.html')) || fetch(r)
      return (await cache.match(r, { ignoreSearch: true })) || fetch(r)
    })(),
  )
})
