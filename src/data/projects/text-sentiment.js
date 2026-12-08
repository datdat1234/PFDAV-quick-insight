import { pageTitle, problem, dataset, sections } from './text-sentiment.content.js'

/** @typedef {import('../projectTypes.js').Project} Project */

/** @type {Project} */
export const project = {
  slug: 'text-sentiment',
  title: pageTitle,
  dataType: 'Text',
  authorId: '2670266',
  summary: problem,
  problem,
  dataset,
  sections,
}
