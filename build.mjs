import {
  mkdirSync,
  cpSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  rmSync,
} from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname } from 'node:path'
const files = [
  'index.html',
  'style.css',
  'app.js',
  'podcast-data.js',
  'phonics-audio.js',
  'phonics-data.js',
  'phonics.js',
  'radio.js',
  'podcast-hosts.js',
  'podcasts.js',
  'sections.js',
  'dashboard.js',
  'mentors.js',
  'listening.js',
  'stories.js',
  'reader.js',
  'course.js',
  'english.js',
  'speaking.js',
  'manifest.webmanifest',
  ...readdirSync('assets', { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => (d.parentPath + '/' + d.name).replace(/^assets\//, 'assets/'))
    .sort(),
]
const digest = createHash('sha256')
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist/assets', { recursive: true })
for (const f of files) {
  digest.update(f).update(readFileSync(f))
  mkdirSync(dirname('dist/' + f), { recursive: true })
  cpSync(f, 'dist/' + f)
}
const phonicsAudio = files.filter((f) => f.startsWith('assets/phonics/'))
const sw = readFileSync('sw.js', 'utf8')
writeFileSync(
  'dist/sw.js',
  sw
    .replace(
      "'v1'",
      JSON.stringify(digest.update(sw).digest('hex').slice(0, 16)),
    )
    .replace(
      '/* phonics audio */',
      phonicsAudio.map((f) => JSON.stringify('./' + f)).join(',\n  '),
    ),
)
