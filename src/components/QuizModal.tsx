import { useEffect, useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PHOTO_GUIDELINES, firstUnanswered } from '../data/quiz';
import { useQuizFlow } from '../hooks/useQuizFlow';
import { MOTION, gsap, prefersReducedMotion } from '../lib/motion';
import type { QuizState } from '../types/quiz';
import { QuestionScreen } from './quiz/QuestionScreen';
import { QuizFooter } from './quiz/QuizFooter';
import { QuizHeader } from './quiz/QuizHeader';
import { QuizSummary } from './quiz/QuizSummary';
import '../styles/quiz.css';

interface QuizModalProps {
  isOpen: boolean;
  quizState: QuizState;
  onUpdateState: (updater: (prev: QuizState) => QuizState) => void;
  onClose: () => void;
}

export function QuizModal({ isOpen, quizState, onUpdateState, onClose }: QuizModalProps) {
  const flow = useQuizFlow(quizState, onUpdateState);
  const bodyRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.documentElement.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // New screen: start at the top and move focus to its heading.
  useEffect(() => {
    if (!isOpen) return;
    bodyRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [isOpen, quizState.currentId, quizState.screen]);

  // Screen transition: short slide + fade. Opacity only, so input is never blocked.
  const screenKey = quizState.screen === 'q' ? `q-${quizState.currentId}` : quizState.screen;
  useLayoutEffect(() => {
    if (!isOpen || prefersReducedMotion()) return;
    const el = bodyRef.current?.querySelector('.qz-screen');
    if (!el) return;
    const tween = gsap.fromTo(
      el,
      { opacity: 0, x: flow.direction === 'back' ? -16 : 16 },
      { opacity: 1, x: 0, duration: MOTION.quick, ease: MOTION.ease, clearProps: 'transform,opacity' }
    );
    return () => {
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, screenKey]);

  if (!isOpen) return null;

  const { screen, path, route, stepIndex, question } = flow;

  /** Small confirmation "pop" on the selection marker of the tapped answer. */
  const answerFeedback = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const target = (e.target as HTMLElement).closest('.qz-option, .qz-pic, .qz-pill, .qz-seg button');
    if (!target) return;
    requestAnimationFrame(() => {
      if (!target.isConnected) return;
      const mark = target.querySelector('.qz-mark');
      gsap.fromTo(
        mark ?? target,
        { scale: mark ? 0.6 : 0.97 },
        { scale: 1, duration: 0.35, ease: mark ? 'back.out(3)' : MOTION.ease, clearProps: 'transform' }
      );
    });
  };
  const missingId = screen === 'done' ? firstUnanswered(quizState) : undefined;

  const counter =
    screen === 'q'
      ? path
        ? `Question ${stepIndex + 1} of ${route.length}`
        : 'Question 1'
      : screen === 'done'
        ? 'Quiz complete'
        : screen === 'photo'
          ? 'Step 2 of 3 · Photos'
          : 'Step 3 of 3 · Payment';

  const progress = screen === 'q' ? (path ? (stepIndex + 1) / route.length : 0.02) : 1;

  return (
    <div aria-label="Style quiz" aria-modal="true" className="qz" role="dialog" data-lenis-prevent>
      <QuizHeader
        counter={counter}
        progress={progress}
        sections={screen === 'q' ? flow.sections : []}
        currentSection={screen === 'q' ? flow.currentSection : null}
        onClose={onClose}
      />

      <div className="qz-body" ref={bodyRef} onClick={answerFeedback}>
        <div className="qz-container">
          {screen === 'q' && (
            <QuestionScreen
              key={question.id}
              ref={headingRef}
              question={question}
              answers={quizState.answers}
              path={path}
              direction={flow.direction}
              onToggle={flow.toggle}
              onSetValue={flow.setValue}
              onSubmit={flow.goNext}
            />
          )}

          {screen === 'done' && (
            <QuizSummary
              ref={headingRef}
              quizState={quizState}
              path={path}
              hasMissing={Boolean(missingId)}
              onEdit={flow.editAnswer}
            />
          )}

          {screen === 'photo' && (
            <div key="screen-photo" className="qz-screen qz-screen--fwd qz-legacy">
              <div className="eb">Your photos</div>
              <h2 ref={headingRef} tabIndex={-1}>
                A clearer picture of you.
              </h2>
              <p className="hint">
                Use these photo guidelines when the secure upload step is connected. This local
                preview does not upload or store images.
              </p>

              <div className="sum">
                {PHOTO_GUIDELINES.map((item) => (
                  <div key={item.label}>
                    <span>{item.label}</span>
                    <b>{item.instruction}</b>
                  </div>
                ))}
              </div>

              <p className="note">
                Privacy before upload: Aatheia must publish its verified photo access, storage and
                deletion policy before collecting personal photos. No upload is active in this
                prototype.
              </p>

              <div className="act2">
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => flow.goToScreen('done', 'back')}
                >
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button type="button" className="btn" onClick={() => flow.goToScreen('pay')}>
                  Continue to payment <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {screen === 'pay' && (
            <div key="screen-pay" className="qz-screen qz-screen--fwd qz-legacy">
              <h2 ref={headingRef} tabIndex={-1}>
                Your personal style guide
              </h2>
              <p className="note">
                Checkout preview only. No payment is taken and no order is submitted in this
                website prototype.
              </p>

              <div className="sum">
                <div>
                  <span>Guide</span>
                  <b>Personalised digital PDF, eight chapters</b>
                </div>
                <div>
                  <span>Includes</span>
                  <b>One free revision</b>
                </div>
                <div>
                  <span>Delivery</span>
                  <b>Within 48 hours after payment and complete answers/photos</b>
                </div>
                <div>
                  <span>Total</span>
                  <b>₹1,499 · one-time</b>
                </div>
              </div>

              <div className="act2">
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => flow.goToScreen('photo', 'back')}
                >
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button type="button" className="btn" disabled>
                  Pay ₹1,499 (not connected)
                </button>
                <button type="button" className="btn btn--outline" onClick={onClose}>
                  Close prototype
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {screen === 'q' && (
        <QuizFooter
          showBack={flow.canGoBack}
          backLabel={flow.returnToSummary ? 'Summary' : 'Back'}
          primaryLabel={
            flow.returnToSummary ? 'Save changes' : flow.isLastStep ? 'See my summary' : 'Continue'
          }
          error={flow.error}
          onBack={flow.goBack}
          onPrimary={flow.goNext}
        />
      )}

      {screen === 'done' && (
        <QuizFooter
          showBack={false}
          primaryLabel={missingId ? 'Answer remaining questions' : 'Continue to photo submission'}
          onBack={flow.goBack}
          onPrimary={missingId ? flow.answerRemaining : () => flow.goToScreen('photo')}
        />
      )}
    </div>
  );
}
