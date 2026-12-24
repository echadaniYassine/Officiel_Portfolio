import { normalize } from '../text/normalize.js'
import { STOP_WORDS } from '../text/stopwords.js'

const ARABIC = /[\u0621-\u064a]/
const LATIN = /[a-z]/
// Short words that only one of the two languages uses, and accents English lacks.
const FRENCH_HINTS = /[éèêàùçôîû]|\b(bonjour|salut|merci|bonsoir|projets?|competences?|langues?|etudes|stages?)\b/i
const ENGLISH_HINTS = /\b(hi|hello|hey|thanks|projects?|skills?|languages?|available|studies|work)\b/i

/**
 * Arabic by script, then French or English by counting stop words.
 * Returns null when nothing decides, so the caller can keep the current language.
 */
export function detectLanguage(text) {
  const words = normalize(text).split(' ')
  const arabic = words.filter((word) => ARABIC.test(word)).length
  const latin = words.filter((word) => LATIN.test(word)).length
  if (arabic === 0 && latin === 0) return null
  // Arabic questions often contain Latin project names, so a third of the words is enough.
  if (arabic / (arabic + latin) >= 1 / 3) return 'ar'

  const scores = { en: 0, fr: 0 }
  for (const word of words) {
    const en = STOP_WORDS.en.has(word)
    const fr = STOP_WORDS.fr.has(word)
    if (en && !fr) scores.en += 1
    if (fr && !en) scores.fr += 1
  }
  if (FRENCH_HINTS.test(text)) scores.fr += 1
  if (ENGLISH_HINTS.test(text)) scores.en += 1
  if (scores.en === scores.fr) return null
  return scores.en > scores.fr ? 'en' : 'fr'
}
