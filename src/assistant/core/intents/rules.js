// Weighted keyword rules. Each concept adds its weight; the best total wins.
// "a+b" adds its weight when both concepts are present.

export const INTENTS = {
  greeting: { greeting: 1.6 },
  thanks: { thanks: 1.6 },
  smalltalk: { smalltalk: 3, assistant: 1 },
  about: { profile: 3, who: 2, person: 0.5 },
  projects: { project: 3, site: 2, build: 2 },
  skills: { skill: 3, know: 1.5, technology: 2.5, testing: 3.1, backend: 2.5, frontend: 2.5, fullstack: 1.5, database: 2.5, cms: 3 },
  experience: { experience: 3, payroll: 4, shopping: 4, game: 4, current: 0.3, internship: 4, previous: 1.8, build: 0.2 },
  education: { study: 3.5, certificate: 3.5, engineer: 4 },
  availability: { available: 3.5, looking: 3.2, contract: 2.5, when: 0.7, 'cityname+experience': 3.5, 'city+looking': 1.5, 'city+experience': 3.6 },
  location: { city: 3.4, cityname: 1.5, where: 1, live: 0.4, person: 0.2 },
  languages: { spoken: 3.5, tongue: 3.3 },
  contact: { contact: 3.6, message: 1.2, person: 0.4 },
  cv: { cv: 4 },
  salary: { salary: 5, price: 1.2, person: 0.4 },
  assistant: { assistant: 3.7, you: 1.6, privacy: 1.5 },
  privacy: { privacy: 4 },
}

/**
 * @param {Set<string>} concepts everything the question talks about
 * @returns {{intent: string | null, score: number, margin: number}}
 */
export function detectIntent(concepts) {
  const ranked = Object.entries(INTENTS)
    .map(([intent, weights]) => {
      let score = 0
      for (const [concept, weight] of Object.entries(weights)) {
        if (concept.split('+').every((name) => concepts.has(name))) score += weight
      }
      return { intent, score }
    })
    .filter(({ score }) => score >= 1.5)
    .sort((a, b) => b.score - a.score)
  if (ranked.length === 0) return { intent: null, score: 0, margin: 0 }
  return { ...ranked[0], margin: ranked[0].score - (ranked[1]?.score ?? 0) }
}
