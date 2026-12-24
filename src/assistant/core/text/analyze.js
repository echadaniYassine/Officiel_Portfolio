import { normalize } from './normalize.js'
import { isAnyStopWord } from './stopwords.js'
import { conceptsOf, joinPhrases } from './synonyms.js'

// "Compresse-moi ce PDF" asks for work, "parle-moi de Pilote" asks a question.
const TASK = /(?<!\p{L})(?!(?:parle|dis|dites|montre|donne|explique|raconte|présente|presente|décris|decris|aide)[sz]?-|(?:parl|montr|donn|expliqu|racont|présent|décriv|aid)ez-)\p{L}+-moi(?!\p{L})/giu

/** Words written like names: a capital inside a sentence, or Latin letters in Arabic. */
function namesIn(text) {
  const words = text.split(/[\s'’]+/).slice(1)
  const names = /[\u0621-\u064a]/.test(text) ? words.filter((w) => /[a-z]/i.test(w)) : words.filter((w) => /^\p{Lu}/u.test(w))
  return new Set(names.map(normalize))
}

/** Splits a question into words with their meanings. */
export function analyze(text) {
  const joined = joinPhrases(normalize(text.replace(TASK, 'world ')))
  const words = joined === '' ? [] : joined.split(' ')
  const names = namesIn(text)
  const tokens = words.map((word) => ({
    word,
    concepts: conceptsOf(word),
    stop: word.length === 1 || isAnyStopWord(word) || (word.startsWith('و') && isAnyStopWord(word.slice(1))),
    name: names.has(word),
  }))
  return { tokens, concepts: new Set(tokens.flatMap((token) => [...token.concepts])) }
}
