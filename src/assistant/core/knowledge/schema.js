// The shape of the facts file, checked by hand. Returns a list of readable problems.

export const LANGS = ['en', 'fr', 'ar']
export const TYPES = [
  'profile',
  'project',
  'skill',
  'education',
  'experience',
  'availability',
  'contact',
  'faq',
]
export const FACETS = ['what', 'stack', 'demo', 'how']
export const STATUSES = ['confirmed', 'to_confirm']
export const LINK_KINDS = ['demo', 'code', 'contact', 'email', 'cv']
export const SOURCE_KINDS = ['github', 'portfolio', 'project', 'yassine']

const isText = (value) => typeof value === 'string' && value.trim() !== ''

export function isAllowedLink(href, allowedLinks) {
  if (!isText(href)) return false
  let url
  try {
    url = new URL(href)
  } catch {
    return false
  }
  if (url.protocol === 'mailto:') return allowedLinks.includes(href)
  if (url.protocol !== 'https:' || url.username || url.password) return false
  return allowedLinks.some((prefix) => url.href.startsWith(prefix))
}

export function validateFacts(data) {
  const problems = []
  const report = (where, message) => problems.push(`${where}: ${message}`)
  if (!data || !Array.isArray(data.facts) || !Array.isArray(data.projects)) {
    return ['file: "facts" and "projects" must be lists']
  }
  const allowed = data.allowedLinks ?? []
  const translated = (where, field, value) => {
    for (const lang of LANGS) {
      if (!isText(value?.[lang])) report(where, `${field} has no "${lang}" translation`)
    }
  }

  const projectIds = new Set()
  for (const project of data.projects) {
    const where = `project ${project.id ?? '?'}`
    if (!isText(project.id) || !isText(project.name)) report(where, 'needs an id and a name')
    if (projectIds.has(project.id)) report(where, 'duplicate id')
    projectIds.add(project.id)
    if (!Array.isArray(project.tech) || project.tech.length === 0) report(where, 'has no tech')
    for (const href of [project.card, project.repo]) {
      if (href && !isAllowedLink(href, allowed)) report(where, `link not allowed: ${href}`)
    }
  }

  const ids = new Set()
  for (const fact of data.facts) {
    const where = `fact ${fact.id ?? '?'}`
    if (!isText(fact.id)) report(where, 'needs an id')
    if (ids.has(fact.id)) report(where, 'duplicate id')
    ids.add(fact.id)
    if (!TYPES.includes(fact.type)) report(where, `unknown type "${fact.type}"`)
    if (!STATUSES.includes(fact.status)) report(where, `unknown status "${fact.status}"`)
    if (!Array.isArray(fact.tags)) report(where, 'tags must be a list')
    translated(where, 'title', fact.title)
    translated(where, 'text', fact.text)
    if (fact.short) translated(where, 'short', fact.short)
    if (fact.type === 'project') {
      if (!projectIds.has(fact.project)) report(where, `unknown project "${fact.project}"`)
      if (!FACETS.includes(fact.facet)) report(where, `unknown facet "${fact.facet}"`)
      if (fact.facet === 'what' && !fact.short) report(where, 'needs a short text')
    }
    if (!isText(fact.origin)) report(where, 'does not say where it comes from')
    if (!Array.isArray(fact.sources) || fact.sources.length === 0) report(where, 'has no source')
    for (const source of fact.sources ?? []) {
      if (!SOURCE_KINDS.includes(source.kind)) report(where, `unknown source "${source.kind}"`)
      if (!isText(source.label)) report(where, 'a source has no label')
      if (source.href && !isAllowedLink(source.href, allowed)) {
        report(where, `source link not allowed: ${source.href}`)
      }
    }
    for (const link of fact.links ?? []) {
      if (!LINK_KINDS.includes(link.kind)) report(where, `unknown link "${link.kind}"`)
      if (!isAllowedLink(link.href, allowed)) report(where, `link not allowed: ${link.href}`)
    }
  }
  return problems
}
