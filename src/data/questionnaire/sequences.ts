import type { QuizPath } from '../../types/quiz';

/**
 * Question order for each path, matching the reference site’s
 * preOrder / postOrder (flow-data.js).
 *
 * The men’s and women’s sequences are listed separately on purpose:
 * a question that appears in one list can never appear on the other path.
 * Shared, gender-neutral questions (e.g. C01, HCOL) appear in both lists
 * with identical wording.
 *
 * Conditional questions are listed in their position and filtered at
 * runtime by `isApplicable` in branching.ts.
 *
 * G02M / G02W are answered on the same screen as G01M / G01W, so they
 * are not separate steps (see SCREEN_COMPANIONS).
 */

/** The very first screen, shared by both paths: it chooses the path. */
export const PATH_QUESTION_ID = 'S01';

export const MENS_SEQUENCE = {
  /** Asked before checkout on the reference site. */
  pre: [
    'S01',
    'AGE01',
    'C01',
    'C04',
    'O01',
    'E01',
    'C02',
    'B04',
    'C05',
    'C06M',
    'C07',
    'C08',
    'G01M', // + G02M on the same screen
    'G03M',
    'H01',
    'H04M',
    'HCOL',
    'H06',
    'H07',
    'F01M',
    'A01M',
    'FR02',
  ],
  /** "Your remaining details" on the reference site. */
  post: [
    'B01',
    'B02',
    'B03',
    'C03',
    'E02',
    'X01',
    'X02',
    'H02',
    'H03',
    'F02',
    'F03',
    'R01',
    'K01',
    'K02',
    'A02',
    'A03',
    'A04A',
    'A04',
    'FR03',
    'FR04',
  ],
} as const;

export const WOMENS_SEQUENCE = {
  pre: [
    'S01',
    'AGE01',
    'C01',
    'C04',
    'O01',
    'E01',
    'C02',
    'B04',
    'C05',
    'C06W',
    'C07',
    'C08',
    'G01W', // + G02W on the same screen
    'G03W',
    'H01',
    'H04W',
    'HCOL',
    'H06',
    'H07',
    'A01W',
    'FR02',
  ],
  post: [
    'B01',
    'B02',
    'B03',
    'C03',
    'E02',
    'X01',
    'X02',
    'H02',
    'H03',
    'R01',
    'K01',
    'K02',
    'A02',
    'A03',
    'A04A',
    'A04',
    'FR03',
    'FR04',
  ],
} as const;

export const SEQUENCES: Record<QuizPath, { pre: readonly string[]; post: readonly string[] }> = {
  men: MENS_SEQUENCE,
  women: WOMENS_SEQUENCE,
};

/** Questions answered on the same screen as another question. */
export const SCREEN_COMPANIONS: Readonly<Record<string, string>> = {
  G01M: 'G02M',
  G01W: 'G02W',
};

/** Ids that never get a screen of their own. */
export const COMPANION_IDS = new Set(Object.values(SCREEN_COMPANIONS));

/**
 * Number of question screens, shortest to longest branch, across both paths
 * (men’s 22–42, women’s 21–39). Verified by the branching check script.
 */
export const QUIZ_LENGTH_RANGE = { min: 21, max: 42 } as const;
