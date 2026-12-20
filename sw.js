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
  './radio.js',
  './podcast-hosts.js',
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
// Activate a new version as soon as it is cached instead of waiting for
// every open tab to close; the page then offers a reload.
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  ),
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
      const cached = await cache.match(r, { ignoreSearch: true })
      const range = r.headers.get('range')
      // Safari asks for audio in byte ranges and rejects a full 200 reply.
      if (cached && range) return partial(cached, range)
      return cached || fetch(r)
    })(),
  )
})
async function partial(res, range) {
  const [, a, b] = /^bytes=(\d*)-(\d*)$/i.exec(range) || []
  if (!a && !b) return res
  const buf = await res.arrayBuffer()
  const start = a ? Number(a) : Math.max(0, buf.byteLength - Number(b || 0))
  let end = a && b ? Number(b) : buf.byteLength - 1
  end = Math.min(end, buf.byteLength - 1)
  if (start > end || start < 0)
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + buf.byteLength },
    })
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}
