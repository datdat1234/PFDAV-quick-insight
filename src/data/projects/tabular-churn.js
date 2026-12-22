import { pageTitle, problem, dataset, sections } from './tabular.content.js'

/** @typedef {import('../projectTypes.js').Project} Project */

/** @type {Project} */
export const project = {
  slug: 'predicting-house-price-in-vietnam',
  title: pageTitle,
  dataType: 'Tabular',
  authorId: '2670276',
  notebook: {
    github: 'https://github.com/datdat1234/PFDAV-quick-insight/blob/master/source_notebook/VIETNAM_HOUSING_PRICE_PREDICTION.ipynb',
    colab: 'https://colab.research.google.com/drive/1PR-HC8oT6gcfuyJcdPbQ14Cmh3vKlTO6?usp=sharing',
  },
  reportPdf: 'https://drive.google.com/file/d/1xugCZvTwSXBglDrb0SCvFlrpsjHPBzKb/view?usp=sharing',
  youtube: 'https://youtu.be/BvBoQl4cKkg',
  summary: problem,
  problem,
  dataset,
  sections,
}
