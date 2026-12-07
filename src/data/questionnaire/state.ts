import type { QuizAnswers, QuizScreen, QuizState } from '../../types/quiz';
import { QUIZ_CATALOG } from './catalog';
import { REGION_KEYS, countAnswered, firstUnanswered, isValidMeasurement, pruneState } from './branching';
import { PATH_QUESTION_ID } from './sequences';

export const QUIZ_STATE_VERSION = 2 as const;

export function createInitialQuizState(): QuizState {
  return {
    version: QUIZ_STATE_VERSION,
    answers: {},
    confirmedExclusions: [],
    currentId: PATH_QUESTION_ID,
    screen: 'q',
    returnToSummary: false,
  };
}

const SCREENS: QuizScreen[] = ['q', 'done', 'photo', 'pay'];

/**
 * Validate a saved state (e.g. from sessionStorage). Anything that does not
 * match the current catalog is dropped; states saved by the old 10-question
 * dummy quiz are discarded entirely.
 */
export function sanitizeQuizState(raw: unknown): QuizState {
  const fresh = createInitialQuizState();
  if (!raw || typeof raw !== 'object') return fresh;
  const r = raw as Partial<QuizState>;
  if (r.version !== QUIZ_STATE_VERSION || !r.answers || typeof r.answers !== 'object') return fresh;

  const answers: QuizAnswers = {};
  for (const [id, value] of Object.entries(r.answers)) {
    const q = QUIZ_CATALOG[id];
    if (!q) continue;
    if (q.kind === 'age') {
      if (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0) answers[id] = value;
    } else if (q.kind === 'measurement') {
      if (isValidMeasurement(id, value)) answers[id] = { amount: value.amount, unit: value.unit };
    } else if (q.kind === 'region_map') {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        const map: Record<string, string> = {};
        for (const k of REGION_KEYS) {
          const v = (value as Record<string, unknown>)[k];
          if (typeof v === 'string' && q.options.includes(v)) map[k] = v;
        }
        if (Object.keys(map).length) answers[id] = map;
      }
    } else if (Array.isArray(value)) {
      const allowed = id === 'B04' ? [...q.options, 'Chest/bust'] : q.options;
      let list = [...new Set(value.filter((v): v is string => typeof v === 'string' && allowed.includes(v)))];
      if (q.kind === 'single') list = list.slice(0, 1);
      if (list.length || q.exclusion) answers[id] = list;
    }
  }

  const confirmedExclusions = Array.isArray(r.confirmedExclusions)
    ? r.confirmedExclusions.filter((id) => typeof id === 'string' && QUIZ_CATALOG[id]?.exclusion)
    : [];

  const state = pruneState({
    ...fresh,
    answers,
    confirmedExclusions,
    currentId: typeof r.currentId === 'string' && QUIZ_CATALOG[r.currentId] ? r.currentId : fresh.currentId,
    screen: r.screen && SCREENS.includes(r.screen) ? r.screen : 'q',
  });

  // Never resume past an unanswered question.
  if (state.screen !== 'q' && firstUnanswered(state)) return { ...state, screen: 'q' };
  return state;
}

/** True when every question on the current route has been answered. */
export function isQuizComplete(state: QuizState): boolean {
  const { total } = countAnswered(state);
  return total > 0 && !firstUnanswered(state);
}
