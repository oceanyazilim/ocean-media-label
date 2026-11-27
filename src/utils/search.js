// Small in-memory search engine for the header search.
//
// - Accent/case-insensitive, with Turkish dotless ı and German ß folded.
// - Multi-word queries: every word must match somewhere in the item (AND).
// - Ranked: title beats keywords beats body; a whole-word match beats a
//   word-prefix, which beats a mid-word match, which beats a typo match.
// - Typo tolerant: one edit for words of 4+ letters, two for 8+.
//
// Build the index once with createIndex(), then call search() per keystroke.

const FOLD_MAP = { ı: 'i', ß: 'ss', ø: 'o', æ: 'ae', œ: 'oe', đ: 'd', ł: 'l' }

export function fold(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ıßøæœđł]/g, (c) => FOLD_MAP[c])
}

const words = (s) => fold(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean)

const FIELD_WEIGHT = { title: 10, keywords: 5, body: 2 }
const MATCH = { exact: 1, prefix: 0.8, inside: 0.5, fuzzy: 0.3 }

// Edit distance (insert / delete / substitute / swap), abandoned early once it
// exceeds `max`. Returns max + 1 when the words are further apart than that.
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prevPrev = null
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      let v = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost)
      if (prevPrev && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prevPrev[j - 2] + 1)
      }
      row[j] = v
      if (v < best) best = v
    }
    if (best > max) return max + 1
    prevPrev = prev
    prev = row
  }
  return prev[b.length]
}

// How well one query word matches one field (0 = not at all).
function matchWord(token, field) {
  if (!field.text.includes(token)) {
    const max = token.length >= 8 ? 2 : token.length >= 4 ? 1 : 0
    if (!max) return 0
    // Compare against the start of each word too, so a typo still matches
    // while the visitor is only part-way through typing it.
    const hit = field.words.some(
      (w) => editDistance(token, w, max) <= max || (w.length > token.length && editDistance(token, w.slice(0, token.length), max) <= max)
    )
    return hit ? MATCH.fuzzy : 0
  }
  if (field.words.includes(token)) return MATCH.exact
  if (field.words.some((w) => w.startsWith(token))) return MATCH.prefix
  return MATCH.inside
}

/** items: [{ title, keywords?, body?, ...anything }] — extra props are kept. */
export function createIndex(items) {
  return items.map((item) => {
    const fields = {}
    for (const name of Object.keys(FIELD_WEIGHT)) {
      const raw = Array.isArray(item[name]) ? item[name].join(' ') : item[name]
      if (raw) fields[name] = { text: fold(raw), words: words(raw) }
    }
    return { item, fields }
  })
}

/** Returns matching items, best first. Each result is { item, score }. */
export function search(index, query) {
  const tokens = words(query)
  if (!tokens.length) return []
  const phrase = tokens.join(' ')

  const results = []
  for (const entry of index) {
    let score = 0
    let matchedAll = true
    for (const token of tokens) {
      let best = 0
      for (const name in entry.fields) {
        const s = matchWord(token, entry.fields[name]) * FIELD_WEIGHT[name]
        if (s > best) best = s
      }
      if (!best) {
        matchedAll = false
        break
      }
      score += best
    }
    if (!matchedAll) continue
    // The title starting with exactly what was typed is the strongest signal.
    if (entry.fields.title?.text.startsWith(phrase)) score += FIELD_WEIGHT.title
    results.push({ item: entry.item, score })
  }
  return results.sort((a, b) => b.score - a.score)
}
