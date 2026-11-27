// =====================================================================
//  ROSTER COUNTRIES — looks up each roster artist's country of origin in
//  open music databases, keyed by their Spotify artist ID (never by name,
//  so namesakes can't be confused):
//
//    1. Wikidata     — one batched query for all artists (fast)
//    2. MusicBrainz  — one lookup per artist, max 1 request/second (slow)
//
//  Usage:
//    node scripts/roster-countries.mjs              # Wikidata only
//    node scripts/roster-countries.mjs --musicbrainz  # + MusicBrainz (~20–40 min)
//
//  Output: src/data/roster-countries.json
//    { "<spotifyId>": { country: "BR", source: "wikidata" | "musicbrainz", ref: "<url>" } }
//  Existing entries are kept, so the script can be stopped and resumed.
// =====================================================================
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const rosterPath = path.join(root, 'src', 'data', 'roster.json')
const outPath = path.join(root, 'src', 'data', 'roster-countries.json')
const UA = 'OceanMediaRosterSync/1.0 (label website roster import)'

const roster = JSON.parse(fs.readFileSync(rosterPath, 'utf8'))
const found = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, 'utf8')) : {}
const save = () => fs.writeFileSync(outPath, JSON.stringify(found, null, 1) + '\n')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ---------- 1. Wikidata (P1902 = Spotify artist ID) ----------
async function wikidata() {
  const todo = roster.filter((a) => !found[a.id])
  let hits = 0
  for (let i = 0; i < todo.length; i += 150) {
    const ids = todo.slice(i, i + 150).map((a) => `"${a.id}"`).join(' ')
    // Country of citizenship, else country of origin, else the country of the
    // place the act was formed in / the person was born in.
    const query = `SELECT ?sid ?item ?iso WHERE {
      VALUES ?sid { ${ids} }
      ?item wdt:P1902 ?sid .
      { ?item wdt:P27 ?c } UNION { ?item wdt:P495 ?c } UNION { ?item wdt:P740/wdt:P17 ?c } UNION { ?item wdt:P19/wdt:P17 ?c }
      ?c wdt:P297 ?iso .
    }`
    const res = await fetch('https://query.wikidata.org/sparql?format=json', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded', 'user-agent': UA },
      body: 'query=' + encodeURIComponent(query),
    })
    if (!res.ok) throw new Error(`Wikidata ${res.status}`)
    const rows = (await res.json()).results.bindings
    for (const row of rows) {
      const id = row.sid.value
      if (found[id]) continue
      found[id] = { country: row.iso.value, source: 'wikidata', ref: row.item.value }
      hits++
    }
    await sleep(500)
  }
  save()
  console.log(`Wikidata: ${hits} new`)
}

// ---------- 2. MusicBrainz (artist linked to the Spotify URL) ----------
async function musicbrainz() {
  const todo = roster.filter((a) => !found[a.id])
  let hits = 0
  let checked = 0
  for (const a of todo) {
    const url = `https://musicbrainz.org/ws/2/url?resource=${encodeURIComponent(a.spotify)}&inc=artist-rels&fmt=json`
    let res = await fetch(url, { headers: { 'user-agent': UA } })
    if (res.status === 503) {
      // rate limited — back off once and retry
      await sleep(5000)
      res = await fetch(url, { headers: { 'user-agent': UA } })
    }
    checked++
    if (res.ok) {
      const data = await res.json()
      const mbid = (data.relations || []).map((r) => r.artist?.id).find(Boolean)
      if (mbid) {
        await sleep(1100)
        const ar = await fetch(`https://musicbrainz.org/ws/2/artist/${mbid}?fmt=json`, { headers: { 'user-agent': UA } })
        if (ar.ok) {
          const artist = await ar.json()
          // `country` is the ISO code of the artist's own country when known.
          const country = artist.country || artist.area?.['iso-3166-1-codes']?.[0]
          if (country) {
            found[a.id] = { country, source: 'musicbrainz', ref: `https://musicbrainz.org/artist/${mbid}` }
            hits++
          } else {
            found[a.id] = null // listed, but no country on record — don't ask again
          }
        }
      }
    }
    if (checked % 50 === 0) {
      save()
      console.log(`MusicBrainz: ${checked}/${todo.length} checked, ${hits} found`)
    }
    await sleep(1100)
  }
  save()
  console.log(`MusicBrainz: ${hits} new (of ${todo.length} checked)`)
}

await wikidata()
if (process.argv.includes('--musicbrainz')) await musicbrainz()

const known = Object.values(found).filter(Boolean)
const byCountry = {}
for (const k of known) byCountry[k.country] = (byCountry[k.country] || 0) + 1
console.log(`Country known for ${known.length} of ${roster.length} artists`)
console.log(Object.entries(byCountry).sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c}:${n}`).join('  '))
