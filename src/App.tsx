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
import type { PolicyKey, QuizState } from './types';

const QUIZ_STORAGE_KEY = 'aatheia_quiz';

const DEFAULT_QUIZ_STATE: QuizState = {
  answers: Array(10).fill(null),
  step: 0,
  screen: 'q',
};

function loadSavedQuizState(): QuizState {
  try {
    const raw = sessionStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return DEFAULT_QUIZ_STATE;
    const parsed = JSON.parse(raw) as Partial<QuizState>;
    if (Array.isArray(parsed.answers) && parsed.answers.length === 10) {
      return {
        answers: parsed.answers,
        step: typeof parsed.step === 'number' ? parsed.step : 0,
        screen: parsed.screen ?? 'q',
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_QUIZ_STATE;
}

export function App() {
  useRevealOnScroll();

  const [quizState, setQuizState] = useState<QuizState>(loadSavedQuizState);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const answeredCount = quizState.answers.filter((val) => val !== null).length;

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
      const done = prev.answers.filter((x) => x !== null).length;
      if (done === 10 && prev.screen === 'q') {
        return { ...prev, screen: 'done' };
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
