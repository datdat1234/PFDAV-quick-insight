import { pageTitle, problem, dataset, sections } from './text-sentiment.content.js'

/** @typedef {import('../projectTypes.js').Project} Project */

/** @type {Project} */
export const project = {
  slug: 'vietnamese-medical-qa-exploration',
  title: pageTitle,
  dataType: 'Text',
  authorId: '2670266',
  notebook: {
    github: 'https://github.com/datdat1234/PFDAV-quick-insight/blob/master/source_notebook/VIETNAMESE%20MEDICAL%20QA%20EXPLORATION%20%26%20SPECIALTY%20CLASSIFICATION.ipynb',
    colab: 'https://colab.research.google.com/drive/1YyLfstsLjQWIgRIz4Sc1wlZcpo5LKrj4?usp=sharing',
  },
  reportPdf: 'https://drive.google.com/file/d/1zeqC_JV282U7CzKDp9WHbku1_Fk17vSE/view?usp=sharing',
  youtube: 'https://youtu.be/n0Yvv0Qaadk',
  summary: problem,
  problem,
  dataset,
  sections,
}
