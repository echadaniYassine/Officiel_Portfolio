/** Which part of a project a question is about, or null when it does not say. */
export function facetOf(concepts) {
  const has = (...names) => names.some((name) => concepts.has(name))
  if (has('technology') || (has('tool') && has('build'))) return 'stack'
  if (has('live', 'source')) return 'demo'
  return null
}

/** The part suggested by words that often mean something else, or null. */
export function weakFacetOf(concepts) {
  const has = (...names) => names.some((name) => concepts.has(name))
  if (has('backend', 'frontend', 'testing', 'database')) return 'stack'
  if (has('tongue')) return 'what'
  if (has('how', 'more')) return 'how'
  if (has('where', 'available', 'look')) return 'demo'
  return null
}

export const SKILL_OF_TECH = {
  php: 'skills.backend',
  laravel: 'skills.backend',
  mysql: 'skills.backend',
  express: 'skills.backend',
  mongodb: 'skills.backend',
  javascript: 'skills.frontend',
  react: 'skills.frontend',
  nextjs: 'skills.frontend',
  tailwind: 'skills.frontend',
  typescript: 'skills.typescript',
  postgresql: 'skills.basic',
  java: 'skills.basic',
  springboot: 'skills.basic',
  vue: 'skills.basic',
  angular: 'skills.basic',
  pest: 'skills.testing',
  vitest: 'skills.testing',
  playwright: 'skills.testing',
  jquery: 'experience.asic',
  hmvc: 'experience.asic',
  shopify: 'experience.thinkgroup',
  phaser: 'experience.thinkgroup',
  wordpress: 'experience.stationa',
}

const SKILLS = {
  backend: ['skills.backend'],
  frontend: ['skills.frontend'],
  testing: ['skills.testing'],
  database: ['skills.backend', 'skills.basic'],
  cms: ['skills.cms'],
}

/** The facts that answer an intent, narrowed by the other words of the question. */
export function factsFor(intent, concepts) {
  switch (intent) {
    case 'about':
      return ['about']
    case 'skills': {
      const narrowed = Object.keys(SKILLS).filter((concept) => concepts.has(concept))
      if (narrowed.length === 0) return ['skills.backend', 'skills.frontend', 'skills.cms']
      return [...new Set(narrowed.flatMap((concept) => SKILLS[concept]))]
    }
    case 'experience':
      if (concepts.has('shopping')) return ['trendify.what', 'experience.stationa', 'experience.thinkgroup']
      if (concepts.has('game')) return ['experience.thinkgroup']
      if (concepts.has('current') || concepts.has('payroll')) return ['experience.asic']
      return concepts.has('internship') || concepts.has('previous')
        ? ['experience.stationa', 'experience.thinkgroup']
        : ['experience.asic', 'experience.stationa', 'experience.thinkgroup']
    case 'education':
      if (concepts.has('engineer')) return ['education.current']
      if (!concepts.has('study')) return ['certification']
      if (concepts.has('current')) return ['education.current', 'education.ista']
      return ['education.ista', 'education.current', ...(concepts.has('certificate') ? ['certification'] : [])]
    case 'availability':
      if (concepts.has('city')) return ['looking', 'location']
      if (concepts.has('looking') || concepts.has('cityname')) {
        return concepts.has('available') ? ['availability', 'looking'] : ['looking']
      }
      return ['availability']
    case 'location':
      return concepts.has('city') || concepts.has('where') ? ['location'] : ['location', 'looking']
    case 'assistant':
      return concepts.has('privacy') ? ['assistant.what', 'assistant.privacy'] : ['assistant.what']
    case 'privacy':
      return ['assistant.privacy']
    default:
      return [intent] // languages, contact, salary, cv: one fact with the same id
  }
}
