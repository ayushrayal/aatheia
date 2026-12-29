import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { ApproachSection } from './components/ApproachSection';
import { BeforeYouStartSection } from './components/BeforeYouStartSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoBar } from './components/InfoBar';
import { MobileMenu } from './components/MobileMenu';
import { PersonalisationSection } from './components/PersonalisationSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { QuizIntroSection } from './components/QuizIntroSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SampleGuideSection } from './components/SampleGuideSection';
import { StickyMobileCta } from './components/StickyMobileCta';
import { VisualDirectionSection } from './components/VisualDirectionSection';
import { WhatsInsideSection } from './components/WhatsInsideSection';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import {
  countAnswered,
  createInitialQuizState,
  isQuizComplete,
  sanitizeQuizState,
} from './data/quiz';
import type { PolicyKey, QuizState } from './types';

const QUIZ_STORAGE_KEY = 'aatheia_quiz_v2';

// The quiz and policy dialogs load on first use, keeping the first page load light.
const QuizModal = lazy(() => import('./components/QuizModal').then((m) => ({ default: m.QuizModal })));
const PolicyModal = lazy(() =>
  import('./components/PolicyModal').then((m) => ({ default: m.PolicyModal }))
);

/** Warm the quiz chunk as soon as the visitor shows intent. */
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

export function App() {
  useSmoothScroll();
  useRevealOnScroll();

  const [quizState, setQuizState] = useState<QuizState>(loadSavedQuizState);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const { answered: answeredCount, total: totalCount } = countAnswered(quizState);
  const quizComplete = isQuizComplete(quizState);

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
    setIsMobileMenuOpen(false);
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

  return (
    <>
      <Header
        answeredCount={answeredCount}
        totalCount={totalCount}
        isQuizComplete={quizComplete}
        isQuizOpen={isQuizOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        onOpenQuiz={handleOpenQuiz}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
      />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenQuiz={handleOpenQuiz}
      />

      <main id="top">
        <Hero onOpenQuiz={handleOpenQuiz} />
        <InfoBar />
        <ApproachSection />
        <WhatsInsideSection />
        <VisualDirectionSection />
        <ReviewsSection />
        <SampleGuideSection />
        <ProcessSection />
        <PersonalisationSection />
        <QuizIntroSection onOpenQuiz={handleOpenQuiz} />
        <PricingSection
          onOpenQuiz={handleOpenQuiz}
          onOpenPolicy={setActivePolicy}
        />
        <BeforeYouStartSection onOpenPolicy={setActivePolicy} />
        <FaqSection />
        <FinalCtaSection onOpenQuiz={handleOpenQuiz} />
      </main>

      <Footer onOpenPolicy={setActivePolicy} />
      <StickyMobileCta onOpenQuiz={handleOpenQuiz} />

      {activePolicy && (
        <Suspense fallback={null}>
          <PolicyModal
            activePolicy={activePolicy}
            onClose={() => setActivePolicy(null)}
            onSelect={setActivePolicy}
          />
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
