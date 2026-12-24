// When is a question understood well enough to answer it?

export const MIN_COVERAGE = { entity: 0.4, intent: 0.5, tech: 0.5, search: 0.5 }
const NAME_WEIGHT = 2
export const MIN_SEARCH_SCORE = 4
export const MIN_SEARCH_RATIO = 1.15

/**
 * The share of meaningful words the assistant recognised. "What is his favourite
 * Moroccan football club" matches almost nothing, so it stays unanswered even if
 * one word happens to be known.
 * An unknown name ("Google") counts double: the question is probably about it.
 * @param {{word: string, stop: boolean, concepts: Set<string>, entity?: string, name?: boolean}[]} tokens
 * @param {(word: string) => boolean} inFacts true for words that appear in the facts
 */
export function coverage(tokens, inFacts) {
  const words = tokens.filter((token) => !token.stop && !token.concepts.has('person'))
  if (words.length === 0) return 1
  let known = 0
  let unknown = 0
  for (const token of words) {
    if (token.entity || token.concepts.size > 0 || inFacts(token.word)) known += 1
    else unknown += token.name ? NAME_WEIGHT : 1
  }
  return known / (known + unknown)
}

/** The best search result, or null when it is weak or another subject is just as good. */
export function confidentResult(results, sameSubject) {
  const [best, ...others] = results
  if (!best || best.score < MIN_SEARCH_SCORE) return null
  const rival = others.find((other) => !sameSubject(best.id, other.id))
  return rival && best.score < rival.score * MIN_SEARCH_RATIO ? null : best
}
