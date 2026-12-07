import { useCallback, useEffect, useState } from 'react';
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
import { PolicyModal } from './components/PolicyModal';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { QuizIntroSection } from './components/QuizIntroSection';
import { QuizModal } from './components/QuizModal';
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
      if (isQuizComplete(prev) && prev.screen === 'q') {
        return { ...prev, screen: 'done', returnToSummary: false };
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

      <PolicyModal
        activePolicy={activePolicy}
        onClose={() => setActivePolicy(null)}
        onSelect={setActivePolicy}
      />

      <QuizModal
        isOpen={isQuizOpen}
        quizState={quizState}
        onUpdateState={setQuizState}
        onClose={handleCloseQuiz}
      />
    </>
  );
}

export default App;
