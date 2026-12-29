import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { LandingPage } from './components/landing/LandingPage';
import { FOOTER_POLICY_LINKS } from './data/policies';
import { createInitialQuizState, isQuizComplete, sanitizeQuizState } from './data/quiz';
import type { PolicyKey, QuizState } from './types';

const QUIZ_STORAGE_KEY = 'aatheia_quiz_v2';

// The quiz and policy dialogs load on first use, keeping the first page load light.
const QuizModal = lazy(() => import('./components/QuizModal').then((m) => ({ default: m.QuizModal })));
const PolicyModal = lazy(() =>
  import('./components/PolicyModal').then((m) => ({ default: m.PolicyModal }))
);

/** Warm the quiz chunk before the visitor needs it. */
let quizPrefetched = false;
function prefetchQuiz() {
  if (quizPrefetched) return;
  quizPrefetched = true;
  void import('./components/QuizModal');
}

function loadSavedQuizState(): QuizState {
  try {
    const raw = sessionStorage.getItem(QUIZ_STORAGE_KEY);
    if (raw) return sanitizeQuizState(JSON.parse(raw));
  } catch {
    // Ignore storage read errors
  }
  return createInitialQuizState();
}

/** /#refunds, /#privacy, … open that policy straight away. */
function policyFromAddress(): PolicyKey | null {
  const hash = window.location.hash.slice(1).toLowerCase();
  return FOOTER_POLICY_LINKS.find(({ key }) => key.toLowerCase() === hash)?.key ?? null;
}

export function App() {
  const [quizState, setQuizState] = useState<QuizState>(loadSavedQuizState);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(policyFromAddress);

  // Fetch the quiz code in the background once the page has settled.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(prefetchQuiz) : window.setTimeout(prefetchQuiz, 2500);
    return () => {
      if (!w.requestIdleCallback) window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizState));
    } catch {
      // Ignore storage write errors
    }
  }, [quizState]);

  const handleOpenQuiz = useCallback(() => {
    setQuizState((prev) => {
      // A finished phase reopens at its next step rather than on a question.
      if (isQuizComplete(prev) && prev.screen === 'q') {
        return { ...prev, screen: prev.checkout === 'none' ? 'contact' : 'final', returnTo: null };
      }
      return prev;
    });
    setIsQuizOpen(true);
  }, []);

  const handleCloseQuiz = useCallback(() => {
    setIsQuizOpen(false);
  }, []);

  const handleClosePolicy = useCallback(() => setActivePolicy(null), []);

  return (
    <>
      <LandingPage
        onOpenQuiz={handleOpenQuiz}
        onOpenPolicy={setActivePolicy}
        isDialogOpen={isQuizOpen || activePolicy !== null}
      />

      {activePolicy && (
        <Suspense fallback={null}>
          <PolicyModal activePolicy={activePolicy} onClose={handleClosePolicy} onSelect={setActivePolicy} />
        </Suspense>
      )}

      {isQuizOpen && (
        <Suspense fallback={<div className="qz-loading" role="status" aria-label="Loading the style quiz" />}>
          <QuizModal
            isOpen={isQuizOpen}
            quizState={quizState}
            onUpdateState={setQuizState}
            onClose={handleCloseQuiz}
          />
        </Suspense>
      )}
    </>
  );
}

export default App;
