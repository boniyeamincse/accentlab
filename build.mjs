import {
  mkdirSync,
  cpSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  rmSync,
} from 'node:fs'
import { createHash } from 'node:crypto'
const files = [
  'index.html',
  'style.css',
  'app.js',
  'podcast-data.js',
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
  ...readdirSync('assets').map((f) => 'assets/' + f),
]
const digest = createHash('sha256')
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist/assets', { recursive: true })
for (const f of files) {
  digest.update(f).update(readFileSync(f))
  cpSync(f, 'dist/' + f)
}
const sw = readFileSync('sw.js', 'utf8')
writeFileSync(
  'dist/sw.js',
  sw.replace(
    "'v1'",
    JSON.stringify(digest.update(sw).digest('hex').slice(0, 16)),
  ),
)
