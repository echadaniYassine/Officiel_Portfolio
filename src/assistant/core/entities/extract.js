import { normalize } from '../text/normalize.js'
import { TECH, UNLISTED_TECH, conceptWords, conceptsOf } from '../text/synonyms.js'
import { STOP_WORDS } from '../text/stopwords.js'
import { STEMMERS } from '../text/stem.js'
import { isSwap, withinOneEdit } from './editDistance.js'

const MIN_FUZZY = 5
const MIN_SWAP = 4
const ORGANISATIONS = {
  asic: ['asic'],
  stationa: ['station a', 'stationa', 'twiza'],
  thinkgroup: ['think group', 'thinkgroup', 'think groupe', 'think group agency', 'pfe', 'projet de fin d etudes', 'final year project', 'مشروع التخرج'],
  ista: ['ista', 'ista ntic'],
  hightech: ['hightech', 'high tech'],
  orange: ['orange', 'orange digital center'],
}

const entries = (kind, table) =>
  Object.entries(table).flatMap(([id, names]) =>
    names.map((name) => ({ kind, id, words: normalize(name).split(' ') })),
  )

// "demmo" is "demo"
const undouble = (word) => word.replace(/(.)\1+/g, '$1')

/** One typo in a long word, or swapped or doubled letters in a short one. */
const alike = (a, b) =>
  Math.min(a.length, b.length) >= MIN_FUZZY ? withinOneEdit(a, b) : isSwap(a, b) || undouble(a) === undouble(b)

/** Builds the list of names to look for, longest first. */
export function createExtractor(projects) {
  const names = [
    ...entries('project', Object.fromEntries(projects.map((p) => [p.id, [p.name, ...p.aliases]]))),
    ...entries('tech', TECH),
    ...entries('org', ORGANISATIONS),
    ...entries('unlisted', Object.fromEntries(UNLISTED_TECH.map((name) => [name, [name]]))),
  ].sort((a, b) => b.words.length - a.words.length)
  const single = names.filter(({ words }) => words.length === 1 && words[0].length >= MIN_FUZZY)
  const vocabulary = conceptWords().filter((word) => word.length >= MIN_SWAP)

  const stopWords = Object.values(STOP_WORDS).flatMap((set) => [...set]).filter((w) => w.length >= MIN_FUZZY)

  /**
   * Finds names in the tokens, and fixes small typos in names and key words.
   * Marks each token it understood with `entity`.
   */
  return function extract(tokens) {
    const found = { project: [], tech: [], org: [], unlisted: [] }
    const take = (entry, from) => {
      if (!found[entry.kind].includes(entry.id)) found[entry.kind].push(entry.id)
      for (let i = 0; i < entry.words.length; i += 1) tokens[from + i].entity = entry.kind
    }
    for (const entry of names) {
      for (let i = 0; i + entry.words.length <= tokens.length; i += 1) {
        const free = entry.words.every((word, k) => tokens[i + k].word === word && !tokens[i + k].entity)
        if (free) take(entry, i)
      }
    }
    tokens.forEach((token, i) => {
      const { word } = token
      if (token.entity || token.stop || token.concepts.size > 0 || word.length < MIN_SWAP) return
      const close = single.filter(({ words }) => alike(word, words[0]))
      if (close.length > 0) return void take({ ...close[0], words: [word] }, i)
      const forms = [word, ...Object.values(STEMMERS).map((stem) => stem(word))]
      if (word.length >= MIN_FUZZY && stopWords.some((stop) => withinOneEdit(word, stop))) {
        token.stop = true
        return
      }
      for (const candidate of vocabulary) {
        if (forms.some((form) => alike(form, candidate))) {
          for (const concept of conceptsOf(candidate)) token.concepts.add(concept)
        }
      }
    })
    return found
  }
}
