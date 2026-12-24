import { TECH } from '../text/synonyms.js'
import { CHIPS, CHIP_LABELS, TEMPLATES, fill } from './templates.js'

// Each first chip, with a fact it needs.
const CHIP_FACTS = {
  projects: (knowledge) => knowledge.projects.length > 0,
  skills: (knowledge) => knowledge.fact('skills.backend') || knowledge.fact('skills.frontend'),
  experience: (knowledge) => knowledge.fact('experience.asic'),
  availability: (knowledge) => knowledge.fact('availability'),
  contact: (knowledge) => knowledge.fact('contact'),
}

/**
 * Builds replies out of facts and templates. A reply has:
 *   parts   sentences, each with the numbers of its sources
 *   items   a list of projects, when the reply is a list
 *   sources numbered, without duplicates
 *   links   allowed links the visitor can open
 *   chips   questions to ask next, with a short label
 */
export function createComposer(knowledge) {
  const chip = (id, lang, project) => ({
    id: project ? `${id}:${project.id}` : id,
    text: fill(CHIPS[id][lang], { project: project?.name }),
  })
  const startChips = (lang) =>
    Object.keys(CHIP_FACTS)
      .filter((id) => CHIP_FACTS[id](knowledge))
      .map((id) => ({ ...chip(id, lang), label: CHIP_LABELS[id][lang] }))

  function say(kind, template, lang, chips = startChips(lang), values = {}) {
    const text = fill(TEMPLATES[template][lang], values)
    return { kind, lang, factIds: [], parts: [{ text, cites: [] }], items: [], sources: [], links: [], chips }
  }

  /** Returns null when none of the facts is available. */
  function fromFacts(ids, lang, { intro, chips = [] } = {}) {
    const facts = ids.map((id) => knowledge.fact(id)).filter(Boolean)
    if (facts.length === 0) return null
    const reply = say('answer', 'refusal', lang, chips)
    reply.parts = intro ? [{ text: TEMPLATES[intro][lang], cites: [] }] : []
    for (const fact of facts) {
      reply.factIds.push(fact.id)
      reply.parts.push({ text: fact.text[lang], cites: fact.sources.map((s) => cite(reply, s)) })
      const card = fact.facet === 'what' && knowledge.project(fact.project)?.card
      for (const link of card ? [...fact.links, { kind: 'card', href: card }] : fact.links) {
        if (!reply.links.some(({ href }) => href === link.href)) reply.links.push(link)
      }
    }
    return reply
  }

  /** Adds a project list to a reply, or starts one. `techs` names the technologies in the intro. */
  function withProjects(reply, projects, lang, techs = []) {
    const out = reply ?? { ...say('answer', 'projects', lang, []), parts: [] }
    const template = TEMPLATES[techs.length > 0 ? 'projectsWith' : 'projects'][lang]
    out.parts.push({ text: fill(template, { tech: techs.map((id) => TECH[id][0]).join(', ') }), cites: [] })
    for (const project of projects) {
      const fact = knowledge.fact(`${project.id}.what`)
      out.factIds.push(fact.id)
      out.items.push({
        id: project.id,
        title: project.name,
        text: fact.short[lang],
        cite: cite(out, fact.sources[0]),
        question: chip('what', lang, project).text,
      })
    }
    return out
  }

  return { say, fromFacts, withProjects, chip, startChips }
}

function cite(reply, source) {
  const same = reply.sources.find((s) => s.label === source.label && s.href === source.href)
  if (same) return same.n
  const n = reply.sources.length + 1
  reply.sources.push({ n, ...source })
  return n
}
