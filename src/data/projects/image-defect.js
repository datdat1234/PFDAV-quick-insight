import { pageTitle, problem, dataset, sections } from './image.content.js'

/** @typedef {import('../projectTypes.js').Project} Project */

/** @type {Project} */
export const project = {
  slug: 'music-genre-classification-by-cover',
  title: pageTitle,
  dataType: 'Image',
  authorId: '2670276',
  notebook: {
    github: 'https://github.com/datdat1234/PFDAV-quick-insight/blob/master/source_notebook/Music%20Genre%20Classification%20from%20Album%20Covers.ipynb',
    colab: 'https://colab.research.google.com/drive/1k0TKks-kN8wNTC0MtepYwZjYnFy1u5Ce?usp=sharing',
  },
  reportPdf: 'https://drive.google.com/file/d/1LdKBXXQsMSJO9OyJeNsyGpdE7bJybnjU/view?usp=sharing',
  youtube: 'https://youtu.be/bGMkiQCgams',
  summary: problem,
  problem,
  dataset,
  sections,
}