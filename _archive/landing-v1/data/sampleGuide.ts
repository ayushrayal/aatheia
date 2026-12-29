import type { SamplePage } from '../types';

const PAGE_TITLES = [
  'Mira’s Style Reading',
  'THE TRANSFORMATION',
  'READ THE GUIDE',
  'HAIR / OVERVIEW',
  'HAIR / DIRECTION 1',
  'HAIR / THREE VIEWS',
  'HAIR / DIRECTION 2',
  'HAIR / THREE VIEWS',
  'HAIR / DIRECTION 3',
  'HAIR / THREE VIEWS',
  'BROWS / NATURAL DEFINITION',
  'PALETTE / FROM THE LOOKS',
  'WORK / 01 / AATHEIA SAMPLE',
  'WORK / 02 / AATHEIA SAMPLE',
  'WORK / 03 / AATHEIA SAMPLE',
  'EVENING / 01 / AATHEIA SAMPLE',
  'EVENING / 02 / AATHEIA SAMPLE',
  'EVENING / 03 / AATHEIA SAMPLE',
  'CASUAL / 01 / AATHEIA SAMPLE',
  'CASUAL / 02 / AATHEIA SAMPLE',
  'CASUAL / 03 / AATHEIA SAMPLE',
  'TRAINING / 01 / AATHEIA SAMPLE',
  'TRAINING / 02 / AATHEIA SAMPLE',
  'TRAINING / 03 / AATHEIA SAMPLE',
  'ACCESSORIES / EYEWEAR',
  'ACCESSORIES / JEWELLERY',
  'CARE / EVERYDAY',
  'SCENT / TRY IN PERSON',
  'NEXT STEPS / FICTIONAL SAMPLE',
];

export const MIRA_SAMPLE_PAGES: SamplePage[] = PAGE_TITLES.map((title, index) => {
  const pageNumber = index + 1;
  const padded = String(pageNumber).padStart(2, '0');
  return {
    pageNumber,
    src: `/assets/sample/mira-page-${padded}.jpg`,
    title,
    alt: `Mira’s Style Reading, page ${pageNumber} of ${PAGE_TITLES.length}`,
  };
});

export const SAMPLE_PDF_URL = '/assets/sample/mira-style-reading.pdf';
