import { LANGS } from '../knowledge/schema.js'
import { joinSearchPhrases, searchTerm } from '../text/equivalents.js'
import { STOP_WORDS } from '../text/stopwords.js'
import { joinPhrases } from '../text/synonyms.js'
import { normalize } from '../text/normalize.js'
import { createIndex } from './bm25.js'

export function searchTerms(text, lang) {
  return joinPhrases(joinSearchPhrases(normalize(text)))
    .split(' ')
    .filter((word) => word !== '' && !STOP_WORDS[lang].has(word))
    .map((word) => searchTerm(word, lang))
}

/** One index per language. Tags are written in all languages, so they are in each. */
export function createFactIndexes(facts) {
  return Object.fromEntries(
    LANGS.map((lang) => [
      lang,
      createIndex(
        facts.map((fact) => ({
          id: fact.id,
          fields: {
            title: searchTerms(fact.title[lang], lang),
            tags: fact.tags.flatMap((tag) => searchTerms(tag, lang)),
            text: searchTerms(fact.text[lang], lang),
          },
        })),
      ),
    ]),
  )
}
