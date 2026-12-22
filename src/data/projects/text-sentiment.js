import { pageTitle, problem, dataset, sections } from './text-sentiment.content.js'

/** @typedef {import('../projectTypes.js').Project} Project */

/** @type {Project} */
export const project = {
  slug: 'text-sentiment',
  title: pageTitle,
  dataType: 'Text',
  authorId: '2670266',
  notebook: {
    colab: 'https://drive.google.com/file/d/1YyLfstsLjQWIgRIz4Sc1wlZcpo5LKrj4/view?usp=sharing',
  },
  reportPdf: 'https://drive.google.com/file/d/1zeqC_JV282U7CzKDp9WHbku1_Fk17vSE/view?usp=sharing',
  youtube: 'https://youtu.be/n0Yvv0Qaadk',
  summary: problem,
  problem,
  dataset,
  sections,
}
