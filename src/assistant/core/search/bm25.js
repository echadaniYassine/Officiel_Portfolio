// Okapi BM25, written by hand. Each document has fields; a word found in a
// boosted field counts as several occurrences.

export const K1 = 1.2
export const B = 0.75
export const FIELD_BOOSTS = { title: 3, tags: 2, text: 1 }

/**
 * @param {{id: string, fields: Record<string, string[]>}[]} documents
 */
export function createIndex(documents, { k1 = K1, b = B, boosts = FIELD_BOOSTS } = {}) {
  const postings = new Map() // term -> Map(document index -> weighted frequency)
  const lengths = documents.map(({ fields }, index) => {
    let length = 0
    for (const [field, terms] of Object.entries(fields)) {
      const boost = boosts[field] ?? 1
      length += terms.length * boost
      for (const term of terms) {
        if (!postings.has(term)) postings.set(term, new Map())
        const counts = postings.get(term)
        counts.set(index, (counts.get(index) ?? 0) + boost)
      }
    }
    return length
  })
  const count = documents.length
  const averageLength = count === 0 ? 0 : lengths.reduce((sum, n) => sum + n, 0) / count

  const idf = (term) => {
    const n = postings.get(term)?.size ?? 0
    return Math.log(1 + (count - n + 0.5) / (n + 0.5))
  }

  function search(terms, limit = 5) {
    const scores = new Map()
    for (const term of new Set(terms)) {
      const counts = postings.get(term)
      if (!counts) continue
      const weight = idf(term)
      for (const [index, frequency] of counts) {
        const saturation = k1 * (1 - b + (b * lengths[index]) / averageLength)
        const score = (weight * frequency * (k1 + 1)) / (frequency + saturation)
        scores.set(index, (scores.get(index) ?? 0) + score)
      }
    }
    return [...scores]
      .map(([index, score]) => ({ id: documents[index].id, score }))
      .sort((x, y) => y.score - x.score || (x.id < y.id ? -1 : 1))
      .slice(0, limit)
  }

  return { search, idf, has: (term) => postings.has(term) }
}
