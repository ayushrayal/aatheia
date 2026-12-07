import { useEffect, useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Camera, FileText, Info, LockKeyhole, RotateCcw, Clock3 } from 'lucide-react';
import { PHOTO_GUIDELINES, firstUnanswered } from '../data/quiz';
import { DISPLAY_PRICE } from '../data/pricing';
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
    // Answer cards settle in just after the question (first dozen only; opacity
    // and transform only, so nothing shifts and taps are never blocked).
    const cards = Array.from(
      el.querySelectorAll<HTMLElement>('.qz-option, .qz-pic, .qz-region, .qz-field, .qz-ph, .qz-rcpt')
    ).slice(0, 12);
    const cardTween = cards.length
      ? gsap.fromTo(
          cards,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, ease: MOTION.ease, stagger: 0.035, delay: 0.06, clearProps: 'transform,opacity' }
        )
      : null;
    return () => {
      tween.kill();
      cardTween?.kill();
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
            <div key="screen-photo" className="qz-screen qz-screen--fwd qz-stage">
              <div className="qz-head">
                <p className="qz-eyebrow">Step 2 of 3 · Your photos</p>
                <h2 className="qz-title" ref={headingRef} tabIndex={-1}>
                  A clearer picture of you.
                </h2>
                <p className="qz-helper">
                  Use these photo guidelines when the secure upload step is connected. This local
                  preview does not upload or store images.
                </p>
              </div>

              <ol className="qz-photos">
                {PHOTO_GUIDELINES.map((item, i) => {
                  const [num, ...rest] = item.label.split(' · ');
                  const optional = num === 'Optional';
                  return (
                    <li key={item.label} className={`qz-ph${optional ? ' qz-ph--optional' : ''}`}>
                      <span className="qz-ph__icon" aria-hidden="true">
                        <Camera size={16} strokeWidth={1.5} />
                      </span>
                      <span className="qz-ph__num">{optional ? 'Optional' : num ?? String(i + 1)}</span>
                      <b className="qz-ph__name">{rest.join(' · ') || item.label}</b>
                      <p>{item.instruction}</p>
                    </li>
                  );
                })}
              </ol>

              <p className="qz-callout" role="note">
                <LockKeyhole size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Privacy before upload: Aatheia must publish its verified photo access, storage and
                  deletion policy before collecting personal photos. No upload is active in this
                  prototype.
                </span>
              </p>

              <div className="qz-stage__acts">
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
            <div key="screen-pay" className="qz-screen qz-screen--fwd qz-stage">
              <div className="qz-head">
                <p className="qz-eyebrow">Step 3 of 3 · Payment</p>
                <h2 className="qz-title" ref={headingRef} tabIndex={-1}>
                  Your personal style guide
                </h2>
              </div>

              <div className="qz-rcpt">
                <ul className="qz-rcpt__lines">
                  <li>
                    <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Guide</span>
                    <b>Personalised digital PDF, eight chapters</b>
                  </li>
                  <li>
                    <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Includes</span>
                    <b>One free revision</b>
                  </li>
                  <li>
                    <Clock3 size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Delivery</span>
                    <b>Within 48 hours after payment and complete answers/photos</b>
                  </li>
                </ul>
                <div className="qz-rcpt__total">
                  <span>Total · one-time</span>
                  <b>₹1,499</b>
                  <small>
                    Charged in INR. ≈ {DISPLAY_PRICE.symbol}
                    {DISPLAY_PRICE.amount} {DISPLAY_PRICE.currency}, approximate conversion.
                  </small>
                </div>
              </div>

              <p className="qz-callout qz-callout--warn" role="note">
                <Info size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Checkout preview only. No payment is taken and no order is submitted in this
                  website prototype.
                </span>
              </p>

              <div className="qz-stage__acts">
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
                <button type="button" className="btn-link qz-stage__close" onClick={onClose}>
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
