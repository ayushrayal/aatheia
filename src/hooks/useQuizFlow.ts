import { useCallback, useState } from 'react';
import {
  PHOTO_PROMPTS,
  QUIZ_CATALOG,
  SCREEN_COMPANIONS,
  canContinue,
  firstUnanswered,
  getPath,
  getPhaseRoute,
  getQuestion,
  getStageLabel,
  idsOnScreen,
  phaseOf,
  pruneState,
  toggleOption,
} from '../data/quiz';
import type { QuizAnswerValue, QuizContact, QuizScreen, QuizState } from '../types/quiz';

type Updater = (fn: (prev: QuizState) => QuizState) => void;

/** Validation messages, worded as on the reference questionnaire. */
function validationMessage(id: string): string {
  const q = QUIZ_CATALOG[id];
  if (q?.kind === 'age') return 'Enter a valid age in whole years to continue.';
  if (q?.kind === 'measurement') return 'Enter a positive measurement with up to two decimal places.';
  return 'Choose an answer to continue.';
}

/**
 * Quiz navigation, following the live questionnaire's two phases:
 *
 *   before-payment questions → contact (→ recap) → offer / checkout
 *   → seven guided photos → after-payment questions → final review → submit
 *
 * All selection and branching rules come from data/questionnaire; this hook
 * only moves between screens.
 */
export function useQuizFlow(quizState: QuizState, onUpdateState: Updater) {
  const [direction, setDirection] = useState<'fwd' | 'back'>('fwd');
  const [error, setError] = useState<string | null>(null);

  const { answers, currentId, screen, returnTo } = quizState;
  const path = getPath(answers);
  const phase = phaseOf(currentId);
  const route = getPhaseRoute(answers, phase);
  const stepIndex = Math.max(0, route.indexOf(currentId));
  const question = QUIZ_CATALOG[currentId] ?? getQuestion(route[0] ?? 'S01');
  const isLastStep = path !== null && stepIndex === route.length - 1;

  /** Sections in the active phase, in order, with the current one marked. */
  const sections = route.reduce<string[]>((acc, id) => {
    const label = getStageLabel(id);
    if (!acc.includes(label)) acc.push(label);
    return acc;
  }, []);
  const currentSection = getStageLabel(question.id);

  const toggle = useCallback(
    (questionId: string, value: string) => {
      setError(null);
      onUpdateState((prev) =>
        pruneState({
          ...prev,
          answers: {
            ...prev.answers,
            [questionId]: toggleOption(questionId, prev.answers[questionId], value),
          },
        })
      );
    },
    [onUpdateState]
  );

  const setValue = useCallback(
    (questionId: string, value: QuizAnswerValue | undefined) => {
      setError(null);
      onUpdateState((prev) => {
        const next = { ...prev.answers };
        if (value === undefined) delete next[questionId];
        else next[questionId] = value;
        return pruneState({ ...prev, answers: next });
      });
    },
    [onUpdateState]
  );

  const goNext = useCallback(() => {
    if (!canContinue(quizState.currentId, quizState)) {
      setError(validationMessage(quizState.currentId));
      return;
    }
    setError(null);
    setDirection('fwd');
    onUpdateState((prev) => {
      // Continuing past an exclusion screen records "nothing ruled out" when empty.
      const nextAnswers = { ...prev.answers };
      const confirmed = new Set(prev.confirmedExclusions);
      for (const id of idsOnScreen(prev.currentId)) {
        if (QUIZ_CATALOG[id]?.exclusion) {
          if (!Array.isArray(nextAnswers[id])) nextAnswers[id] = [];
          confirmed.add(id);
        }
      }
      const next = pruneState({ ...prev, answers: nextAnswers, confirmedExclusions: [...confirmed] });

      if (prev.returnTo) {
        // A changed answer can open new branch questions: answer those (in the
        // phase being reviewed), then return straight to the review screen.
        const reviewPhase = prev.returnTo === 'recap' ? 'before-payment' : undefined;
        const missing = firstUnanswered(next, reviewPhase);
        return missing
          ? { ...next, currentId: missing }
          : { ...next, screen: prev.returnTo, returnTo: null };
      }

      const p = phaseOf(prev.currentId);
      const nextRoute = getPhaseRoute(next.answers, p);
      const nextId = nextRoute[nextRoute.indexOf(prev.currentId) + 1];
      if (nextId) return { ...next, currentId: nextId };
      // End of a phase.
      return p === 'before-payment'
        ? { ...next, screen: 'contact' as QuizScreen }
        : { ...next, screen: 'final' as QuizScreen };
    });
  }, [quizState, onUpdateState]);

  const goBack = useCallback(() => {
    setError(null);
    setDirection('back');
    onUpdateState((prev) => {
      if (prev.returnTo) return { ...prev, screen: prev.returnTo, returnTo: null };
      const p = phaseOf(prev.currentId);
      const r = getPhaseRoute(prev.answers, p);
      const i = r.indexOf(prev.currentId);
      if (i > 0) return { ...prev, currentId: r[i - 1] };
      // First after-payment question: back to the last photo.
      if (p === 'after-payment') return { ...prev, screen: 'photos', photoIndex: PHOTO_PROMPTS.length - 1 };
      return prev;
    });
  }, [onUpdateState]);

  /** Edit one answer from the recap (before payment) or the final review. */
  const editAnswer = useCallback(
    (questionId: string, from: 'recap' | 'final') => {
      // Bottoms (G02) are edited on the shared tops screen (G01).
      const screenId =
        Object.entries(SCREEN_COMPANIONS).find(([, c]) => c === questionId)?.[0] ?? questionId;
      setError(null);
      setDirection('back');
      onUpdateState((prev) => ({ ...prev, currentId: screenId, screen: 'q', returnTo: from }));
    },
    [onUpdateState]
  );

  const goToScreen = useCallback(
    (next: QuizScreen, dir: 'fwd' | 'back' = 'fwd') => {
      setError(null);
      setDirection(dir);
      onUpdateState((prev) => ({ ...prev, screen: next }));
    },
    [onUpdateState]
  );

  const setContact = useCallback(
    (patch: Partial<QuizContact>) => {
      onUpdateState((prev) => ({ ...prev, contact: { ...prev.contact, ...patch } }));
    },
    [onUpdateState]
  );

  /**
   * Enter the after-payment phase. Only called with 'preview' today (no
   * gateway is connected, and that control says no payment is taken).
   */
  const startAfterPayment = useCallback(
    (status: 'preview' | 'paid') => {
      setError(null);
      setDirection('fwd');
      onUpdateState((prev) => ({ ...prev, checkout: status, screen: 'photos', photoIndex: 0 }));
    },
    [onUpdateState]
  );

  const setPhotoIndex = useCallback(
    (index: number, dir: 'fwd' | 'back' = 'fwd') => {
      setDirection(dir);
      onUpdateState((prev) => ({ ...prev, photoIndex: index }));
    },
    [onUpdateState]
  );

  /** After the seventh photo: the first after-payment question. */
  const finishPhotos = useCallback(() => {
    setDirection('fwd');
    onUpdateState((prev) => {
      if (prev.returnTo === 'final') return { ...prev, screen: 'final', returnTo: null };
      const first = getPhaseRoute(prev.answers, 'after-payment')[0];
      return first ? { ...prev, screen: 'q', currentId: first } : { ...prev, screen: 'final' };
    });
  }, [onUpdateState]);

  /** Answer anything still open, then come back to the given review screen. */
  const answerRemaining = useCallback(
    (from: 'recap' | 'final') => {
      setDirection('fwd');
      onUpdateState((prev) => {
        const missing = firstUnanswered(prev, from === 'recap' ? 'before-payment' : undefined);
        return missing ? { ...prev, currentId: missing, screen: 'q', returnTo: from } : prev;
      });
    },
    [onUpdateState]
  );

  return {
    path,
    phase,
    route,
    stepIndex,
    question,
    screen,
    returnTo,
    isLastStep,
    sections,
    currentSection,
    direction,
    error,
    setError,
    canGoBack: stepIndex > 0 || Boolean(returnTo) || phase === 'after-payment',
    toggle,
    setValue,
    goNext,
    goBack,
    editAnswer,
    goToScreen,
    setContact,
    startAfterPayment,
    setPhotoIndex,
    finishPhotos,
    answerRemaining,
  };
}

export type QuizFlow = ReturnType<typeof useQuizFlow>;
