// Three light stemmers. They only need to bring related words together; the
// result does not have to be a real word.

function cut(word, suffixes, minimum) {
  for (const [suffix, replacement = ''] of suffixes) {
    if (word.endsWith(suffix) && word.length - suffix.length >= minimum) {
      return word.slice(0, -suffix.length) + replacement
    }
  }
  return word
}

const LATIN = /^[a-z]+$/

const EN_PLURALS = [['sses', 'ss'], ['ies', 'y'], ['ss', 'ss'], ['us', 'us'], ['is', 'is'], ['s']]
const EN_SUFFIXES = [
  ['ization', 'ize'], ['ational', 'ate'], ['fulness', 'ful'], ['ability', 'able'], ['ments'],
  ['ment'], ['ness'], ['ings'], ['ing'], ['edly'], ['ed'], ['ers'], ['er'], ['ly'],
]

export function stemEnglish(word) {
  if (!LATIN.test(word) || word.length < 4) return word
  let stem = cut(word, EN_PLURALS, 3)
  const shorter = cut(stem, EN_SUFFIXES, 3)
  if (shorter !== stem) {
    stem = shorter
    // stopped -> stop, but keep pass, call, buzz
    if (/([^aeiouylsz])\1$/.test(stem)) stem = stem.slice(0, -1)
  }
  if (stem.length > 3) stem = stem.replace(/e$/, '').replace(/([^aeiou])y$/, '$1i')
  return stem
}

const FR_SUFFIXES = [
  ['issements'], ['issement'], ['atrices', 'at'], ['ateurs', 'at'], ['ations', 'at'], ['atrice', 'at'],
  ['ateur', 'at'], ['ation', 'at'], ['ements'], ['ement'], ['euses'], ['ences', 'ent'], ['ence', 'ent'],
  ['euse'], ['eurs'], ['eur'], ['ives', 'if'], ['ive', 'if'], ['ites'], ['ite'], ['aient'], ['aux', 'al'],
  ['iez'], ['ions'], ['ais'], ['ait'], ['ant'], ['ees'], ['ee'], ['es'], ['ez'], ['er'], ['ir'], ['s'], ['x'],
  ['e'],
]

export function stemFrench(word) {
  if (!LATIN.test(word) || word.length < 4) return word
  const stem = cut(word, FR_SUFFIXES, 3)
  return stem.length > 3 ? stem.replace(/([^aeiou])\1$/, '$1') : stem
}

const AR_PREFIXES = ['وال', 'بال', 'كال', 'فال', 'لل', 'ال']
const AR_SUFFIXES = [
  ['اتها'], ['اته'], ['اتهم'], ['تها'], ['ته'], ['ها'], ['هم'], ['ات'], ['ان'], ['ون'], ['ين'], ['يه'], ['ه'], ['ي'], ['ا'],
]

export function stemArabic(word) {
  if (!/^[\u0621-\u064a]+$/.test(word)) return word
  let stem = word
  const prefix = AR_PREFIXES.find((p) => stem.startsWith(p) && stem.length - p.length >= 3)
  if (prefix) stem = stem.slice(prefix.length)
  else if (/^[وبلف]/.test(stem) && stem.length >= 6) stem = stem.slice(1)
  return cut(stem, AR_SUFFIXES, 3)
}

export const STEMMERS = { en: stemEnglish, fr: stemFrench, ar: stemArabic }
export const stem = (word, lang) => STEMMERS[lang](word)
