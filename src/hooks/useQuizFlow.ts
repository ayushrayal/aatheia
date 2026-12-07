import { useCallback, useState } from 'react';
import {
  QUIZ_CATALOG,
  SCREEN_COMPANIONS,
  canContinue,
  firstUnanswered,
  getPath,
  getQuestion,
  getRoute,
  getStageLabel,
  idsOnScreen,
  pruneState,
  toggleOption,
} from '../data/quiz';
import type { QuizAnswerValue, QuizState } from '../types/quiz';

type Updater = (fn: (prev: QuizState) => QuizState) => void;

/** Validation messages, worded as on the reference questionnaire. */
function validationMessage(id: string): string {
  const q = QUIZ_CATALOG[id];
  if (q?.kind === 'age') return 'Enter a valid age in whole years to continue.';
  if (q?.kind === 'measurement') return 'Enter a positive measurement with up to two decimal places.';
  return 'Choose an answer to continue.';
}

/**
 * Quiz navigation and answering. All selection and branching rules come from
 * data/questionnaire; this hook only moves between screens.
 */
export function useQuizFlow(quizState: QuizState, onUpdateState: Updater) {
  const [direction, setDirection] = useState<'fwd' | 'back'>('fwd');
  const [error, setError] = useState<string | null>(null);

  const { answers, currentId, screen, returnToSummary } = quizState;
  const path = getPath(answers);
  const route = getRoute(answers);
  const stepIndex = Math.max(0, route.indexOf(currentId));
  const question = QUIZ_CATALOG[currentId] ?? getQuestion(route[0]);
  const isLastStep = path !== null && stepIndex === route.length - 1;

  /** Sections in the active journey, in order, with the current one marked. */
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

      if (prev.returnToSummary) {
        // A changed answer can open new branch questions: answer those, then
        // return straight to the summary.
        const missing = firstUnanswered(next);
        return missing
          ? { ...next, currentId: missing }
          : { ...next, screen: 'done', returnToSummary: false };
      }
      const nextRoute = getRoute(next.answers);
      const nextId = nextRoute[nextRoute.indexOf(prev.currentId) + 1];
      return nextId ? { ...next, currentId: nextId } : { ...next, screen: 'done' };
    });
  }, [quizState, onUpdateState]);

  const goBack = useCallback(() => {
    setError(null);
    setDirection('back');
    onUpdateState((prev) => {
      if (prev.returnToSummary) return { ...prev, screen: 'done', returnToSummary: false };
      const r = getRoute(prev.answers);
      const i = r.indexOf(prev.currentId);
      return i > 0 ? { ...prev, currentId: r[i - 1] } : prev;
    });
  }, [onUpdateState]);

  const editAnswer = useCallback(
    (questionId: string) => {
      // Bottoms (G02) are edited on the shared tops screen (G01).
      const screenId =
        Object.entries(SCREEN_COMPANIONS).find(([, c]) => c === questionId)?.[0] ?? questionId;
      setError(null);
      setDirection('back');
      onUpdateState((prev) => ({ ...prev, currentId: screenId, screen: 'q', returnToSummary: true }));
    },
    [onUpdateState]
  );

  const goToScreen = useCallback(
    (next: QuizState['screen'], dir: 'fwd' | 'back' = 'fwd') => {
      setDirection(dir);
      onUpdateState((prev) => ({ ...prev, screen: next }));
    },
    [onUpdateState]
  );

  const answerRemaining = useCallback(() => {
    setDirection('fwd');
    onUpdateState((prev) => {
      const missing = firstUnanswered(prev);
      return missing ? { ...prev, currentId: missing, screen: 'q', returnToSummary: true } : prev;
    });
  }, [onUpdateState]);

  return {
    path,
    route,
    stepIndex,
    question,
    screen,
    returnToSummary,
    isLastStep,
    sections,
    currentSection,
    direction,
    error,
    canGoBack: stepIndex > 0 || returnToSummary,
    toggle,
    setValue,
    goNext,
    goBack,
    editAnswer,
    goToScreen,
    answerRemaining,
  };
}

export type QuizFlow = ReturnType<typeof useQuizFlow>;
