import type {
  QuestionPhase,
  MeasurementAnswer,
  QuizAnswers,
  QuizAnswerValue,
  QuizPath,
  QuizState,
  RegionKey,
  RegionMapAnswer,
} from '../../types/quiz';
import { QUIZ_CATALOG, getQuestion } from './catalog';
import { COMPANION_IDS, PATH_QUESTION_ID, SCREEN_COMPANIONS, SEQUENCES } from './sequences';

/*
 * Branching rules ported from the reference site’s flow-engine.js.
 * Each rule below states the condition exactly as the site applies it.
 */

export const REGION_KEYS: RegionKey[] = ['Nose', 'Forehead', 'Cheeks', 'Chin'];

const asList = (v: QuizAnswerValue | undefined): string[] => (Array.isArray(v) ? v : []);
const has = (a: QuizAnswers, id: string, value: string) => asList(a[id]).includes(value);

/** The chosen path, or null before S01 is answered. */
export function getPath(a: QuizAnswers): QuizPath | null {
  if (has(a, PATH_QUESTION_ID, 'Women’s')) return 'women';
  if (has(a, PATH_QUESTION_ID, 'Men’s')) return 'men';
  return null;
}

/** Accessories selected on whichever path is active. */
function selectedAccessories(a: QuizAnswers): string[] {
  return asList(a[getPath(a) === 'women' ? 'A01W' : 'A01M']);
}

/** Whether a question should be asked, given the answers so far. */
export function isApplicable(id: string, a: QuizAnswers): boolean {
  const q = QUIZ_CATALOG[id];
  if (!q) return false;
  const path = getPath(a);

  // Path separation: men’s-only and women’s-only questions never cross over.
  if (q.audience !== 'both' && q.audience !== path) return false;

  switch (id) {
    case 'O01':
      return has(a, 'C04', 'Work or formal occasions');
    case 'E01':
    case 'E02':
      return has(a, 'C04', 'Evenings, outings or parties');
    case 'X01':
    case 'X02':
      return has(a, 'C04', 'Gym or exercise');
    case 'H04M':
    case 'H04W':
    case 'HCOL':
    case 'H06':
    case 'H07':
    case 'H02':
    case 'H03':
      return !has(a, 'H01', 'No hair');
    case 'F02':
    case 'F03':
      return (
        path === 'men' &&
        asList(a.F01M).length > 0 &&
        !has(a, 'F01M', 'No facial-hair advice')
      );
    case 'K02':
      return has(a, 'K01', 'Mixed');
    case 'A02':
    case 'A03':
      return selectedAccessories(a).some((v) => !['None', 'Not sure'].includes(v));
    case 'A04A':
    case 'A04':
      return selectedAccessories(a).some((v) => ['Glasses', 'Sunglasses'].includes(v));
    case 'FR03':
    case 'FR04':
      return !has(a, 'FR02', 'I prefer no fragrance');
    default:
      return true;
  }
}

/**
 * Ordered list of screens for the current answers. Before the path is
 * chosen, only the path question is known.
 */
export function getRoute(a: QuizAnswers): string[] {
  const path = getPath(a);
  if (!path) return [PATH_QUESTION_ID];
  const { pre, post } = SEQUENCES[path];
  return [...pre, ...post].filter((id) => !COMPANION_IDS.has(id) && isApplicable(id, a));
}

/** Screens of one phase (before or after payment), in order. */
export function getPhaseRoute(a: QuizAnswers, phase: QuestionPhase): string[] {
  return getRoute(a).filter((id) => QUIZ_CATALOG[id]?.phase === phase);
}

/** Phase of a question; the path question counts as before payment. */
export function phaseOf(id: string): QuestionPhase {
  return QUIZ_CATALOG[id]?.phase ?? 'before-payment';
}

/** Ids answered on a screen (a screen can carry a companion question). */
export function idsOnScreen(screenId: string): string[] {
  const companion = SCREEN_COMPANIONS[screenId];
  return companion ? [screenId, companion] : [screenId];
}

/** Section label shown above each question (reference site’s stage()). */
export function getStageLabel(id: string): string {
  if (QUIZ_CATALOG[id]?.phase === 'after-payment') return 'Your remaining details';
  if (id === 'AGE01') return 'Your direction';
  if (/^H|^F0/.test(id)) return 'Your hair';
  if (/^A|^FR|^R|^K/.test(id)) return 'Finishing touches';
  if (/^B|^C0[5-8]|^G/.test(id)) return 'Your fit';
  return 'Your direction';
}

/* ------------------------------ Options ------------------------------ */

const EXCLUSION_HIDDEN = ['Nothing to rule out', 'None'];
const STRAP_OPTIONS = ['Tight bands', 'Leather', 'Sweaty straps'];

/** Options to display for a question, given the answers so far. */
export function getVisibleOptions(id: string, a: QuizAnswers): string[] {
  const q = getQuestion(id);
  let options = q.options;
  // Exclusion questions: an empty selection already means "nothing to rule out".
  if (q.exclusion) options = options.filter((x) => !EXCLUSION_HIDDEN.includes(x));
  if (id === 'B04' && getPath(a) === 'women') {
    options = options.map((x) => (x === 'Chest' ? 'Chest/bust' : x));
  }
  if (
    id === 'A03' &&
    !selectedAccessories(a).some((x) => /Watch|Smartwatch|Bracelet|bangles/i.test(x))
  ) {
    options = options.filter((x) => !STRAP_OPTIONS.includes(x));
  }
  return options;
}

/** Values that clear every other selection when chosen. */
export function exclusiveValues(id: string): string[] {
  return [
    'Nothing to rule out',
    'Not sure',
    'None',
    'Nothing in particular',
    'No strong preference',
    'No changes',
    'I prefer no fragrance',
    ...(id === 'H01' ? ['No hair'] : []),
  ];
}

/** Apply a tap on an option and return the new selection. */
export function toggleOption(id: string, current: QuizAnswerValue | undefined, value: string): string[] {
  const q = getQuestion(id);
  if (q.kind === 'single') return [value];

  let selected = asList(current);
  if (selected.includes(value)) return selected.filter((x) => x !== value);

  const exclusive = exclusiveValues(id);
  if (exclusive.includes(value)) return [value];
  selected = selected.filter((x) => !exclusive.includes(x));

  if (id.startsWith('H04')) {
    if (/Open to/.test(value)) {
      // "Open to shorter or longer" replaces specific length choices (but keeps "tie back").
      selected = selected.filter((x) => !/short|length|longer|trim/i.test(x) || /tie back/.test(x));
    } else if (!/tie back/.test(value)) {
      selected = selected.filter((x) => !/Open to/.test(x));
    }
  }
  if (id === 'F03') {
    if (value === 'Only neaten what I have') return [value];
    selected = selected.filter((x) => x !== 'Only neaten what I have');
  }
  return [...selected, value];
}

/* ---------------------------- Measurements ---------------------------- */

export const MEASUREMENT_UNITS: Record<string, MeasurementAnswer['unit'][]> = {
  B01: ['cm', 'in'],
  B02: ['kg', 'lb'],
};

export function isValidMeasurement(id: string, v: QuizAnswerValue | undefined): v is MeasurementAnswer {
  if (!v || Array.isArray(v) || typeof v !== 'object') return false;
  const m = v as Partial<MeasurementAnswer>;
  return (
    typeof m.amount === 'number' &&
    Number.isFinite(m.amount) &&
    m.amount > 0 &&
    m.amount < 10000 &&
    !!m.unit &&
    (MEASUREMENT_UNITS[id] ?? []).includes(m.unit)
  );
}

export function convertMeasurement(amount: number, from: string, to: string): number {
  const factors: Record<string, number> = { cm: 1, in: 2.54, kg: 1, lb: 0.45359237 };
  return Math.round(((amount * factors[from]) / factors[to]) * 100) / 100;
}

/* ----------------------------- Completion ----------------------------- */

export function isAnswered(
  id: string,
  state: Pick<QuizState, 'answers' | 'confirmedExclusions'>
): boolean {
  const q = QUIZ_CATALOG[id];
  if (!q) return false;
  const v = state.answers[id];
  if (q.kind === 'age') return typeof v === 'number' && Number.isSafeInteger(v) && v >= 0;
  if (q.kind === 'measurement') return isValidMeasurement(id, v);
  if (v === undefined) return false;
  if (Array.isArray(v)) {
    return v.length > 0 || (q.exclusion && state.confirmedExclusions.includes(id));
  }
  if (typeof v === 'object') return Object.keys(v).length > 0;
  return false;
}

/** Can the customer press Continue on this screen? Exclusion screens can be left empty. */
export function canContinue(
  screenId: string,
  state: Pick<QuizState, 'answers' | 'confirmedExclusions'>
): boolean {
  const q = QUIZ_CATALOG[screenId];
  if (!q) return false;
  if (q.exclusion) return true;
  return isAnswered(screenId, state);
}

/**
 * First unanswered screen. With a phase, only that phase is checked.
 * Without one, after-payment questions count only once checkout is done.
 */
export function firstUnanswered(
  state: Pick<QuizState, 'answers' | 'confirmedExclusions'> & Partial<Pick<QuizState, 'checkout'>>,
  phase?: QuestionPhase
): string | undefined {
  const unlocked = state.checkout !== undefined && state.checkout !== 'none';
  const route = phase
    ? getPhaseRoute(state.answers, phase)
    : unlocked
      ? getRoute(state.answers)
      : getPhaseRoute(state.answers, 'before-payment');
  return route.find((id) => !idsOnScreen(id).every((x) => isAnswered(x, state)));
}

/**
 * Progress for the header's resume button: before payment it counts the
 * before-payment questions; after checkout, the whole questionnaire.
 */
export function countAnswered(state: QuizState): { answered: number; total: number } {
  const route =
    state.checkout === 'none' ? getPhaseRoute(state.answers, 'before-payment') : getRoute(state.answers);
  const answered = route.filter((id) => idsOnScreen(id).every((x) => isAnswered(x, state))).length;
  return { answered, total: getPath(state.answers) ? route.length : 0 };
}

/* ------------------------------ Pruning ------------------------------ */

/**
 * Remove answers that no longer apply (e.g. after switching path, or after
 * un-ticking an occasion), so men’s and women’s answers never mix.
 */
export function pruneState<T extends Pick<QuizState, 'answers' | 'confirmedExclusions'>>(state: T): T {
  const answers: QuizAnswers = { ...state.answers };
  const women = getPath(answers) === 'women';

  if (Array.isArray(answers.B04)) {
    answers.B04 = answers.B04.map((x) =>
      women && x === 'Chest' ? 'Chest/bust' : !women && x === 'Chest/bust' ? 'Chest' : x
    );
  }
  for (const id of Object.keys(answers)) {
    if (!isApplicable(id, answers)) delete answers[id];
  }
  if (Array.isArray(answers.A03)) {
    const allowed = getVisibleOptions('A03', answers);
    answers.A03 = answers.A03.filter((x) => allowed.includes(x));
  }
  return {
    ...state,
    answers,
    confirmedExclusions: state.confirmedExclusions.filter((id) => isApplicable(id, answers)),
  };
}

/* ------------------------------ Display ------------------------------ */

export function optionLabel(id: string, value: string): string {
  return QUIZ_CATALOG[id]?.optionLabels?.[value] ?? value;
}

export function formatAnswer(id: string, state: Pick<QuizState, 'answers' | 'confirmedExclusions'>): string {
  const q = QUIZ_CATALOG[id];
  const v = state.answers[id];
  if (!q || v === undefined) return '–';
  if (typeof v === 'number') return `${v} years`;
  if (Array.isArray(v)) {
    if (!v.length) return q.exclusion ? 'Nothing ruled out' : '–';
    return v.map((x) => optionLabel(id, x)).join(' · ');
  }
  if (isValidMeasurement(id, v)) return `${v.amount} ${v.unit}`;
  const regions = v as RegionMapAnswer;
  return REGION_KEYS.filter((k) => regions[k])
    .map((k) => `${k}: ${regions[k]}`)
    .join(' · ');
}
