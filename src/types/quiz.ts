/* ------------------------------------------------------------------
 * Questionnaire types
 *
 * Question ids (S01, AGE01, C04, G01M, …) are the reference
 * questionnaire's own field ids. Keep them stable: branching rules,
 * image mapping and saved answers are all keyed by these ids.
 * ------------------------------------------------------------------ */

/** The two completely separate questionnaire paths. */
export type QuizPath = 'men' | 'women';

/** Which path(s) a question belongs to. */
export type QuestionAudience = 'both' | QuizPath;

/**
 * When a question is asked, per the live questionnaire reference
 * (Aatheia – Live Questionnaire, 7 December 2026):
 * `before-payment` — answered before the offer and checkout;
 * `after-payment` — "remaining details", after the seven guided photos.
 */
export type QuestionPhase = 'before-payment' | 'after-payment';

export type QuestionKind =
  | 'single'
  | 'multi'
  | 'coverage_groups'
  | 'age'
  | 'measurement'
  | 'region_map';

export type CoverageGroupKey = 'sleeves' | 'neck' | 'length';

export interface QuizQuestion {
  id: string;
  /** Short internal label, used in the answer summary. */
  title: string;
  /** Question as displayed to the customer. */
  question: string;
  /** Helper line displayed under the question. */
  helper: string;
  /** Optional second helper line (only some questions have one). */
  extraHelper?: string;
  kind: QuestionKind;
  /** Stored answer values. Never change these strings without migrating saved answers. */
  options: string[];
  /** Display text when it differs from the stored value (e.g. S01, B03). */
  optionLabels?: Record<string, string>;
  /** Grouped layout for coverage questions (C06M / C06W). */
  groups?: Partial<Record<CoverageGroupKey, string[]>>;
  /**
   * Exclusion questions record what to LEAVE OUT. An empty selection is a
   * valid answer ("nothing to rule out").
   */
  exclusion: boolean;
  audience: QuestionAudience;
  phase: QuestionPhase;
  /** Branch rule as documented on the reference site (for maintainers). */
  branchNote: string;
}

export interface MeasurementAnswer {
  amount: number;
  unit: 'cm' | 'in' | 'kg' | 'lb';
}

export type RegionKey = 'Nose' | 'Forehead' | 'Cheeks' | 'Chin';
export type RegionMapAnswer = Partial<Record<RegionKey, string>>;

export type QuizAnswerValue = string[] | number | MeasurementAnswer | RegionMapAnswer;
export type QuizAnswers = Record<string, QuizAnswerValue>;

/**
 * Screens, in journey order:
 * q (before-payment questions) → contact → [recap] → offer → photos →
 * q (after-payment questions) → final → submitted
 */
export type QuizScreen = 'q' | 'contact' | 'recap' | 'offer' | 'photos' | 'final' | 'submitted';

/** Where an "Edit" from a review screen returns to. */
export type QuizReturnTo = 'recap' | 'final' | null;

export interface QuizContact {
  firstName: string;
  email: string;
  /** Optional second delivery address, added on the final review. */
  extraEmail: string;
}

/**
 * Checkout status. `none` until payment is confirmed. `preview` is set only by
 * the clearly labelled "preview the next steps" control while no payment
 * gateway is connected: it never means a payment was taken. A connected
 * checkout will set `paid` after server-side confirmation.
 */
export type QuizCheckout = 'none' | 'preview' | 'paid';

export interface QuizState {
  /** Bump when the saved shape changes. Version 2 progress is migrated. */
  version: 3;
  answers: QuizAnswers;
  /** Exclusion questions the customer has continued past (even with nothing selected). */
  confirmedExclusions: string[];
  currentId: string;
  screen: QuizScreen;
  returnTo: QuizReturnTo;
  contact: QuizContact;
  checkout: QuizCheckout;
  /** Current guided photo step, 0–6. */
  photoIndex: number;
}
