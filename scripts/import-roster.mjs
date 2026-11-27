// =====================================================================
//  ROSTER IMPORT — turns a raw roster export into src/data/roster.json.
//
//  Input: a JSON array of { id, name, image } collected from the Spotify
//  for Artists roster table (id = Spotify artist ID, image = the avatar URL
//  shown in the table, or null).
//
//  Usage: node scripts/import-roster.mjs <path-to-export.json>
//
//  Output fields per artist:
//    id         Spotify artist ID
//    name       display name, exactly as on Spotify
//    slug       unique URL-safe slug (for /artists#slug or a future page)
//    spotify    public profile link
//    image      320px image URL (null when the artist has no image at all)
//    imageLarge 640px variant of the same image
//    imageType  'profile' = the artist's own profile photo
//               'release' = no profile photo set; Spotify shows a release cover
//               null      = nothing available
// =====================================================================
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const input = process.argv[2]
if (!input) {
  console.error('Usage: node scripts/import-roster.mjs <path-to-export.json>')
  process.exit(1)
}

const raw = JSON.parse(fs.readFileSync(input, 'utf8'))
if (!Array.isArray(raw)) throw new Error('Expected a JSON array')

const ID_RE = /^[A-Za-z0-9]{22}$/
// i.scdn.co image ids: 16-char size prefix + 24-char hash.
const IMAGE_RE = /^https:\/\/i\.scdn\.co\/image\/(ab676161|ab67616d)([0-9a-f]{8})([0-9a-f]{24})$/
// Artist avatars: 320px → 640px. Release covers: 300px → 640px.
const LARGE_PREFIX = { ab676161: 'ab6761610000e5eb', ab67616d: 'ab67616d0000b273' }

function slugify(name) {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .replace(/\$/g, 's')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const seenIds = new Set()
const usedSlugs = new Set()
const skipped = []
const roster = []

for (const row of raw) {
  const id = String(row?.id || '')
  const name = String(row?.name || '').trim()
  if (!ID_RE.test(id) || !name || seenIds.has(id)) {
    skipped.push(row)
    continue
  }
  seenIds.add(id)

  let image = null
  let imageLarge = null
  let imageType = null
  const m = typeof row.image === 'string' ? IMAGE_RE.exec(row.image) : null
  if (m) {
    image = row.image
    imageLarge = `https://i.scdn.co/image/${LARGE_PREFIX[m[1]]}${m[3]}`
    imageType = m[1] === 'ab676161' ? 'profile' : 'release'
  }

  // Names in non-Latin scripts slugify to nothing; duplicates share a name.
  // Both fall back to a slug that carries part of the (unique) Spotify ID.
  let slug = slugify(name)
  if (!slug) slug = `artist-${id.slice(0, 8).toLowerCase()}`
  if (usedSlugs.has(slug)) slug = `${slug}-${id.slice(0, 6).toLowerCase()}`
  usedSlugs.add(slug)

  roster.push({ id, name, slug, spotify: `https://open.spotify.com/artist/${id}`, image, imageLarge, imageType })
}

const out = path.join(root, 'src', 'data', 'roster.json')
// One artist per line: readable diffs when the roster is re-imported.
fs.writeFileSync(out, '[\n' + roster.map((a) => '  ' + JSON.stringify(a)).join(',\n') + '\n]\n')

const count = (type) => roster.filter((a) => a.imageType === type).length
console.log(`Wrote ${roster.length} artists to ${path.relative(root, out)}`)
console.log(`  profile photo: ${count('profile')}`)
console.log(`  release cover: ${count('release')}`)
console.log(`  no image:      ${count(null)}`)
console.log(`  skipped rows:  ${skipped.length}`)
console.log(`  slugs unique:  ${usedSlugs.size === roster.length}`)
