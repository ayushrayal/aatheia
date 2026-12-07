import type { QuizAnswers, QuizContact, QuizScreen, QuizState } from '../../types/quiz';
import { QUIZ_CATALOG } from './catalog';
import {
  REGION_KEYS,
  countAnswered,
  firstUnanswered,
  isValidMeasurement,
  phaseOf,
  pruneState,
} from './branching';
import { PHOTO_PROMPTS } from './photos';
import { PATH_QUESTION_ID } from './sequences';

export const QUIZ_STATE_VERSION = 3 as const;

const EMPTY_CONTACT: QuizContact = { firstName: '', email: '', extraEmail: '' };

export function createInitialQuizState(): QuizState {
  return {
    version: QUIZ_STATE_VERSION,
    answers: {},
    confirmedExclusions: [],
    currentId: PATH_QUESTION_ID,
    screen: 'q',
    returnTo: null,
    contact: { ...EMPTY_CONTACT },
    checkout: 'none',
    photoIndex: 0,
  };
}

const SCREENS: QuizScreen[] = ['q', 'contact', 'recap', 'offer', 'photos', 'final', 'submitted'];

/** A simple, permissive email check (one @, a dot in the domain, no spaces). */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

const str = (v: unknown, max = 254) => (typeof v === 'string' ? v.slice(0, max) : '');

/**
 * Validate a saved state (e.g. from sessionStorage). Anything that does not
 * match the current catalog is dropped. Version 2 progress (the single-phase
 * flow) keeps its answers and resumes in the new two-phase flow.
 */
export function sanitizeQuizState(raw: unknown): QuizState {
  const fresh = createInitialQuizState();
  if (!raw || typeof raw !== 'object') return fresh;
  const r = raw as Omit<Partial<QuizState>, 'version'> & { version?: number };
  if ((r.version !== 2 && r.version !== QUIZ_STATE_VERSION) || !r.answers || typeof r.answers !== 'object') {
    return fresh;
  }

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

  const isV3 = r.version === QUIZ_STATE_VERSION;
  const contactRaw = (isV3 && r.contact && typeof r.contact === 'object' ? r.contact : {}) as Partial<QuizContact>;
  const contact: QuizContact = {
    firstName: str(contactRaw.firstName, 80),
    email: str(contactRaw.email),
    extraEmail: str(contactRaw.extraEmail),
  };
  // Only a real, server-confirmed payment may be restored as "paid"; that
  // cannot exist yet, so anything else restores as unpaid or preview.
  const checkout = isV3 && r.checkout === 'preview' ? 'preview' : 'none';
  const photoIndex =
    isV3 && typeof r.photoIndex === 'number' && r.photoIndex >= 0 && r.photoIndex < PHOTO_PROMPTS.length
      ? Math.floor(r.photoIndex)
      : 0;

  let state: QuizState = pruneState({
    ...fresh,
    answers,
    confirmedExclusions,
    contact,
    checkout,
    photoIndex,
    currentId: typeof r.currentId === 'string' && QUIZ_CATALOG[r.currentId] ? r.currentId : fresh.currentId,
    screen: isV3 && r.screen && SCREENS.includes(r.screen) ? r.screen : 'q',
    returnTo: null,
  });

  // Photos are never stored, so a reload during or after the photo step
  // resumes at the first photo.
  if (state.screen === 'photos' || state.screen === 'final' || state.screen === 'submitted') {
    state = { ...state, screen: 'photos', photoIndex: 0 };
  }
  if (state.screen === 'q' && state.checkout !== 'none' && phaseOf(state.currentId) === 'after-payment') {
    state = { ...state, screen: 'photos', photoIndex: 0 };
  }

  // Before payment, never sit on an after-payment question.
  if (state.checkout === 'none' && phaseOf(state.currentId) === 'after-payment') {
    state = { ...state, screen: 'q' };
  }

  // Never resume past an unanswered before-payment question.
  const missingPre = firstUnanswered(state, 'before-payment');
  if (missingPre && (state.screen !== 'q' || phaseOf(state.currentId) === 'after-payment')) {
    return { ...state, screen: 'q', currentId: missingPre, checkout: 'none' };
  }
  // A version 2 state that had finished the questions resumes at the contact step.
  if (!isV3 && !missingPre && state.screen === 'q' && phaseOf(state.currentId) === 'after-payment') {
    return { ...state, screen: 'contact' };
  }
  if (!isV3 && r.screen && r.screen !== 'q' && !missingPre) return { ...state, screen: 'contact' };
  return state;
}

/** True when every question available so far has been answered. */
export function isQuizComplete(state: QuizState): boolean {
  const { total } = countAnswered(state);
  return total > 0 && !firstUnanswered(state);
}
