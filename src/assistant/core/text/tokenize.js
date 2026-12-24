import { normalize } from './normalize.js'
import { STOP_WORDS } from './stopwords.js'

/** Splits text into normalised words. Punctuation, emojis and symbols disappear. */
export function tokenize(text) {
  const clean = normalize(text)
  return clean === '' ? [] : clean.split(' ')
}

export function contentWords(text, lang) {
  return tokenize(text).filter((word) => !STOP_WORDS[lang].has(word))
}
