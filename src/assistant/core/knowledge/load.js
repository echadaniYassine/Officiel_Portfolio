import { validateFacts } from './schema.js'

// Only confirmed facts can reach an answer. The preview switch exists so the
// author can read the draft facts in the demo; the widget then shows a banner.
export function loadKnowledge(data, { preview = false } = {}) {
  const problems = validateFacts(data)
  if (problems.length > 0) throw new Error(`Invalid facts file\n${problems.join('\n')}`)

  const facts = data.facts.filter((fact) => preview || fact.status === 'confirmed')
  const byId = new Map(facts.map((fact) => [fact.id, fact]))
  const projects = data.projects.filter((project) => byId.has(`${project.id}.what`))
  return {
    facts,
    projects,
    hasDrafts: facts.some((fact) => fact.status !== 'confirmed'),
    fact: (id) => byId.get(id),
    project: (id) => projects.find((project) => project.id === id),
  }
}
