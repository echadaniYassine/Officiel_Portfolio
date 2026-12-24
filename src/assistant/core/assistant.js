import { createComposer } from './answer/compose.js'
import { MIN_COVERAGE, MIN_SEARCH_RATIO, confidentResult, coverage } from './answer/confidence.js'
import { followUpProject, nextTopic, repeatedFacet } from './dialogue/memory.js'
import { createExtractor } from './entities/extract.js'
import { detectIntent } from './intents/rules.js'
import { factsFor, facetOf, weakFacetOf, SKILL_OF_TECH } from './intents/facts.js'
import { detectLanguage } from './language/detect.js'
import { createFactIndexes, searchTerms } from './search/factIndex.js'
import { analyze } from './text/analyze.js'
import { sanitize } from './text/normalize.js'
import { REFUSED_CONCEPTS } from './text/synonyms.js'

const startsWith = (tokens, concept, within = 3) => tokens.slice(0, within).some((token) => token.concepts.has(concept))
const SCHOOLS = { ista: 'education.ista', hightech: 'education.current', orange: 'certification' }
const FACET_ORDER = ['what', 'stack', 'demo', 'how']
const MAX_SUMMARIES = 3
// Intents so wide that a question with precise words is better served by the search.
const VAGUE = ['personal', 'price']
const COUNTABLE = ['projects', 'skills', 'experience', 'languages', 'salary']
const YEAR_INTENTS = [null, 'projects', 'about']
const BROAD = ['projects', 'skills', 'experience', 'about', 'availability']

/**
 * The whole assistant: a pure function from a question to a reply.
 * It reads the facts it was given and nothing else.
 */
export function createAssistant(knowledge) {
  const composer = createComposer(knowledge)
  const extract = createExtractor(knowledge.projects)
  const indexes = createFactIndexes(knowledge.facts)
  const subjectOf = (id) => knowledge.fact(id).project ?? id

  /**
   * @param {string} question
   * @param {{lang?: 'en' | 'fr' | 'ar', topic?: {project: string, facet: string} | null}} context
   *   the language in use and the `topic` of the previous reply
   */
  function ask(question, { lang: current = 'en', topic = null } = {}) {
    const reply = replyTo(question, current, topic)
    return { ...reply, topic: nextTopic(topic, reply, knowledge.fact) }
  }

  function replyTo(question, current, topic) {
    const text = sanitize(question)
    const lang = detectLanguage(text) ?? current
    const { tokens } = analyze(text)
    if (tokens.length === 0) return composer.say('prompt', 'empty', lang)

    const entities = extract(tokens)
    const concepts = new Set(tokens.flatMap((token) => [...token.concepts]))
    const terms = searchTerms(text, lang)
    const inFacts = (word) => searchTerms(word, lang).some((term) => indexes[lang].has(term))
    const q = {
      lang,
      tokens,
      concepts,
      entities,
      terms,
      topic,
      understood: coverage(tokens, inFacts),
      // How well the words around a name are understood.
      around: coverage(tokens.filter((token) => !token.entity), inFacts),
      explained: coverage(tokens.filter((token) => !token.entity), () => false),
      lost: tokens.filter((t) => !t.stop && !t.entity && t.concepts.size === 0 && !inFacts(t.word)).length,
      // Words of the facts that no rule explains: they point at one fact.
      precise: tokens.some((t) => !t.stop && !t.entity && [...t.concepts].every((c) => VAGUE.includes(c)) && inFacts(t.word)),
    }
    return answer(q) ?? composer.say('refusal', 'refusal', lang)
  }

  /** Tries each way to answer, from the most to the least specific. */
  function answer(q) {
    const { tokens, concepts, entities, lang, understood } = q
    const atAsic = entities.org.includes('asic') || concepts.has('experience')
    if (concepts.has('confidential') && atAsic && !concepts.has('override')) {
      return fromFacts(['asic.confidential'], q)
    }
    const found = q.precise ? search(q) : null
    const named = entities.project.length > 0 || found?.project || followUpProject(q, q.topic)
    const refused = REFUSED_CONCEPTS.filter((concept) => concepts.has(concept))
    if (refused.some((concept) => !named || concept !== 'personal')) return null
    if (concepts.has('reset')) return composer.say('reset', 'reset', lang)
    if (understood < MIN_COVERAGE.entity) return null
    // The facts give no reasons.
    if (startsWith(tokens, 'why') && !found?.project) return null

    const project = followUpProject(q, q.topic) ?? topicOfResult(q)
    if (project) return aboutProjects([project], q)
    if (entities.project.length > 0) return aboutProjects(entities.project, q)
    // "Who runs Station A?", "How many people work there?"
    const asksWho = startsWith(tokens, 'who', 1) && !concepts.has('person')
    const asksSize = concepts.has('count') && (entities.org.length > 0 || concepts.has('certificate'))
    if (asksSize || (asksWho && !concepts.has('assistant'))) return null
    if (entities.org.length > 0) return q.around < MIN_COVERAGE.tech ? null : aboutEmployers(q)
    if (entities.tech.length > 0 && concepts.has('certificate')) return fromFacts(['certification'], q)
    if (entities.tech.length > 0) return q.explained < MIN_COVERAGE.tech ? null : aboutTech(q)
    if (entities.unlisted.length > 0) return composer.say('refusal', 'unlistedTech', lang)
    const { intent } = detectIntent(concepts)
    // "How much is the rent in Témara?"
    if (concepts.has('count') && (found || !COUNTABLE.includes(intent))) return null
    if (concepts.has('price') && intent !== 'salary') return null
    const inYear = factsOfYear(q, intent)
    if (inYear.length > 0) return fromFacts(inYear, q)
    const aboutInternship = concepts.has('internship') && !concepts.has('project')
    if (found && isBroad(intent) && !(aboutInternship && found.project)) return fromResult(found, q)
    return byIntent(q) ?? (found && fromResult(found, q))
  }

  // "Who computes the prices?" right after a question about Trendify.
  function topicOfResult({ concepts, topic, precise, lang, terms, understood, entities }) {
    const named = Object.values(entities).some((list) => list.length > 0)
    if (!topic || !precise || named || concepts.has('person') || understood < MIN_COVERAGE.search) return null
    const [best, ...others] = indexes[lang].search(terms, Infinity)
    const own = [best, ...others].find(({ id }) => knowledge.fact(id).project === topic.project)
    return own && own.score * MIN_SEARCH_RATIO >= best.score ? topic.project : null
  }

  function aboutProjects(ids, q) {
    const { concepts, lang } = q
    // Several words nobody taught the assistant: the project is known, the question is not.
    if (q.lost >= 2 && q.explained === 0 && !q.precise) return null
    // The facts hold no dates, prices or user counts for projects.
    if (asksForNumbers(q)) return null
    if (startsWith(q.tokens, 'who', 1) && !concepts.has('build') && !q.precise) return null
    const facet =
      facetOf(concepts) ??
      repeatedFacet(q, q.topic) ??
      (q.precise ? bestFacet(ids, q) : null) ??
      (q.entities.tech.length > 0 ? 'stack' : weakFacetOf(concepts)) ??
      'what'
    const wanted = ids.slice(0, MAX_SUMMARIES)
    const facts = wanted.map((id) =>
      knowledge.fact(`${id}.${facet}`) ? `${id}.${facet}` : `${id}.what`,
    )
    const chips =
      wanted.length > 1
        ? wanted.map((id) => composer.chip('what', lang, knowledge.project(id)))
        : FACET_ORDER.filter((f) => !facts.includes(`${ids[0]}.${f}`) && knowledge.fact(`${ids[0]}.${f}`)).map(
            (f) => composer.chip(f, lang, knowledge.project(ids[0])),
          )
    return composer.fromFacts(facts, lang, { chips })
  }

  function asksForNumbers({ concepts, tokens }) {
    // "When was it launched?", but not "Are my files sent away when I use it?"
    return startsWith(tokens, 'when') || concepts.has('count') || concepts.has('salary')
  }

  // "Does Pilote prevent double booking?" names no facet, but one fact is about it.
  function bestFacet(ids, { tokens, lang }) {
    const other = tokens.filter((token) => !token.entity && !token.stop).map((token) => token.word)
    const results = indexes[lang].search(searchTerms(other.join(' '), lang), Infinity)
    const best = results.find(({ id }) => ids.includes(knowledge.fact(id).project))
    return best ? knowledge.fact(best.id).facet : null
  }

  function aboutEmployers(q) {
    const ids = q.entities.org.map((org) => SCHOOLS[org] ?? `experience.${org}`)
    const askedDetails = ['project', 'how', 'source'].some((concept) => q.concepts.has(concept))
    if (q.concepts.has('salary')) return fromFacts(['salary'], q)
    if (q.entities.org.includes('asic') && q.concepts.has('contract')) return fromFacts(['availability'], q)
    if (q.entities.org.includes('asic') && askedDetails) ids.push('asic.confidential')
    return fromFacts(ids, q)
  }

  function aboutTech(q) {
    const { concepts, entities, lang } = q
    const onlyProjects = concepts.has('project')
    const skills = [...new Set(entities.tech.map((tech) => SKILL_OF_TECH[tech]).filter(Boolean))]
    const projects = knowledge.projects.filter((p) => entities.tech.every((tech) => p.tech.includes(tech)))
    let reply = onlyProjects && projects.length > 0 ? null : fromFacts(skills, q)
    if (projects.length > 0) reply = composer.withProjects(reply, projects, lang, entities.tech)
    if (!reply) return composer.say('refusal', 'unlistedTech', lang)
    if (entities.unlisted.length > 0) {
      reply.parts.unshift(...composer.say('answer', 'otherTech', lang).parts)
    }
    return reply
  }

  function byIntent(q) {
    const { concepts, lang, understood } = q
    const { intent } = detectIntent(concepts)
    if (!intent || understood < MIN_COVERAGE.intent) return null
    if (['greeting', 'thanks', 'smalltalk'].includes(intent)) return composer.say('greeting', intent, lang)
    if (intent === 'projects') {
      return knowledge.projects.length > 0 ? composer.withProjects(null, knowledge.projects, lang) : null
    }
    const reply = fromFacts(narrow(factsFor(intent, concepts), q), q, intent)
    return reply ?? (intent === 'cv' ? composer.say('answer', 'noCv', lang) : null)
  }

  /** Keeps the facts that share a precise word with the question: "his internship in 2024". */
  function narrow(ids, { precise, terms, lang }) {
    if (!precise || ids.length < 2) return ids
    const scores = new Map(indexes[lang].search(terms, Infinity).map(({ id, score }) => [id, score]))
    const top = Math.max(...ids.map((id) => scores.get(id) ?? 0))
    const close = ids.filter((id) => (scores.get(id) ?? 0) * MIN_SEARCH_RATIO >= top)
    return top > 0 ? close : ids
  }

  const isBroad = (intent) => intent === null || BROAD.includes(intent)

  /** "What did he do in 2024?" */
  function factsOfYear({ tokens, lost }, intent) {
    const year = tokens.find(({ word }) => /^20\d\d$/.test(word))?.word
    if (!year || lost > 0 || !YEAR_INTENTS.includes(intent)) return []
    return knowledge.facts
      .filter(({ type, text }) => ['experience', 'education'].includes(type) && text.en.includes(year))
      .map(({ id }) => id)
  }

  /** The fact the search is sure about, or null. */
  function search(q) {
    if (q.understood < MIN_COVERAGE.search) return null
    const results = indexes[q.lang].search(q.terms)
    const best = confidentResult(results, (a, b) => subjectOf(a) === subjectOf(b))
    return best && knowledge.fact(best.id)
  }

  function fromResult(fact, q) {
    return fact.project && facetOf(q.concepts) ? aboutProjects([fact.project], q) : fromFacts([fact.id], q)
  }

  function fromFacts(ids, { lang }, intent) {
    const chips = composer
      .startChips(lang)
      .filter(({ id }) => id !== intent)
      .slice(0, 3)
    return composer.fromFacts(ids, lang, { chips })
  }

  return { ask, startChips: composer.startChips, projects: knowledge.projects }
}
