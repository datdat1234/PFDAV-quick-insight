import { pageTitle, problem, dataset, sections } from './tabular.content.js'

/** @typedef {import('../projectTypes.js').Project} Project */

/** @type {Project} */
export const project = {
  slug: 'predicting-house-price-in-vietnam',
  title: pageTitle,
  dataType: 'Tabular',
  authorId: '2670276',
  summary: problem,
  problem,
  dataset,
  sections,
}
