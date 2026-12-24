import { detectIntent } from '../intents/rules.js'
import { facetOf, weakFacetOf } from '../intents/facts.js'

// The only thing remembered is the last project and what was asked about it.
// It lives in the page's memory and disappears with it.

const MAX_WORDS = 6
const ELLIPSIS = /^(and|et|what about|how about|ماذا عن|و)/
// "Is he available?" after a project question is about Yassine, not the project.
const ABOUT_THE_WORK = [null, 'projects', 'skills', 'about', 'smalltalk']

/**
 * Finds the project a short follow-up refers to: "Is there a demo?",
 * "Quelle est sa stack ?", "tell me more".
 * @returns {string | null} project id
 */
export function followUpProject({ tokens, concepts, entities }, topic) {
  if (!topic || tokens.filter((token) => !token.stop).length > MAX_WORDS) return null
  if (Object.values(entities).some((found) => found.length > 0 && found !== entities.tech)) return null
  if (concepts.has('skill') || concepts.has('person') || concepts.has('project')) return null
  if (!ABOUT_THE_WORK.includes(detectIntent(concepts).intent)) return null
  const pointsBack = concepts.has('pronoun') || ((facetOf(concepts) ?? weakFacetOf(concepts)) && entities.tech.length === 0)
  return pointsBack ? topic.project : null
}

/** "And Kridi?" asks the previous question again about another project. */
export function repeatedFacet({ tokens, entities }, topic) {
  if (!topic?.facet || entities.project.length !== 1) return null
  const others = tokens.filter((token) => !token.entity && !token.stop)
  const start = tokens.map((token) => token.word).join(' ')
  return others.length === 0 && ELLIPSIS.test(start) ? topic.facet : null
}

/** The topic after a reply. Lists and questions about several projects end it. */
export function nextTopic(topic, reply, factOf) {
  if (reply.kind === 'reset' || reply.items.length > 0) return null
  const facts = reply.factIds.map(factOf).filter((fact) => fact.project)
  if (facts.length === 0) return topic
  return facts.length === 1 ? { project: facts[0].project, facet: facts[0].facet } : null
}
