import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { PHOTO_PROMPTS, firstUnanswered, getPhaseRoute, isValidEmail } from '../data/quiz';
import { useQuizFlow } from '../hooks/useQuizFlow';
import { MOTION, gsap, prefersReducedMotion } from '../lib/motion';
import type { QuizState } from '../types/quiz';
import { QuestionScreen } from './quiz/QuestionScreen';
import { QuizFooter } from './quiz/QuizFooter';
import { QuizHeader } from './quiz/QuizHeader';
import { QuizSummary } from './quiz/QuizSummary';
import { ContactScreen, DeliveryPanel, OfferScreen, PhotoStep, SubmittedScreen } from './quiz/JourneySteps';
import { usePhotos } from './quiz/photoStore';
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
  const photos = usePhotos();
  const [contactTried, setContactTried] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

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
  }, [isOpen, quizState.currentId, quizState.screen, quizState.photoIndex]);

  // Screen transition: short slide + fade. Opacity only, so input is never blocked.
  const screenKey =
    quizState.screen === 'q'
      ? `q-${quizState.currentId}`
      : quizState.screen === 'photos'
        ? `photo-${quizState.photoIndex}`
        : quizState.screen;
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
      el.querySelectorAll<HTMLElement>('.qz-option, .qz-pic, .qz-region, .qz-field, .qz-rcpt, .qz-textfield, .qz-photo__drop, .qz-photo__preview')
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

  const { screen, path, route, stepIndex, question, phase } = flow;
  const { contact, photoIndex } = quizState;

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

  const missingPre = screen === 'recap' ? firstUnanswered(quizState, 'before-payment') : undefined;
  const missingAll = screen === 'final' ? firstUnanswered(quizState) : undefined;
  const photosDone = PHOTO_PROMPTS.every((p) => photos[p.id]?.confirmed);
  const missingPhoto = PHOTO_PROMPTS.findIndex((p) => !photos[p.id]?.confirmed);

  /* Header: phase name, counter and progress through the whole journey. */
  const phaseLabel = phase === 'after-payment' ? 'After payment' : 'Before payment';
  const counter =
    screen === 'q'
      ? path
        ? `Question ${stepIndex + 1} of ${route.length}`
        : 'Question 1'
      : screen === 'contact'
        ? 'Your details'
        : screen === 'recap'
          ? 'Your answers'
          : screen === 'offer'
            ? 'Checkout'
            : screen === 'photos'
              ? `Photo ${photoIndex + 1} of ${PHOTO_PROMPTS.length}`
              : screen === 'final'
                ? 'Final review'
                : 'Done';
  // Journey: before-payment questions 0–45%, details/offer 45–55%, photos
  // 55–70%, after-payment questions 70–95%, review 100%.
  const progress =
    screen === 'q'
      ? path
        ? phase === 'before-payment'
          ? ((stepIndex + 1) / route.length) * 0.45
          : 0.7 + ((stepIndex + 1) / route.length) * 0.25
        : 0.02
      : screen === 'contact' || screen === 'recap'
        ? 0.5
        : screen === 'offer'
          ? 0.55
          : screen === 'photos'
            ? 0.55 + ((photoIndex + 1) / PHOTO_PROMPTS.length) * 0.15
            : 1;
  const headerSections = screen === 'q' && path ? flow.sections : [];

  const submitContact = () => {
    setContactTried(true);
    if (!contact.firstName.trim() || !isValidEmail(contact.email)) return;
    setContactTried(false);
    flow.setContact({ firstName: contact.firstName.trim(), email: contact.email.trim() });
    flow.goToScreen('offer');
  };

  const photoNext = () => {
    const p = PHOTO_PROMPTS[photoIndex];
    if (!photos[p.id]?.confirmed) {
      setPhotoError(photos[p.id] ? 'Confirm this photo to continue.' : 'Add this photo to continue.');
      return;
    }
    setPhotoError(null);
    if (quizState.returnTo === 'final' && photosDone) {
      flow.finishPhotos();
      return;
    }
    if (photoIndex < PHOTO_PROMPTS.length - 1) flow.setPhotoIndex(photoIndex + 1);
    else flow.finishPhotos();
  };

  /** Back from the contact step / final review: the last question of that phase. */
  const backToLastQuestion = (p: 'before-payment' | 'after-payment') => {
    flow.setError(null);
    onUpdateState((prev) => {
      const r = getPhaseRoute(prev.answers, p);
      return { ...prev, screen: 'q', returnTo: null, currentId: r[r.length - 1] ?? prev.currentId };
    });
  };

  return (
    <div aria-label="Style quiz" aria-modal="true" className="qz" role="dialog" data-lenis-prevent>
      <QuizHeader
        counter={counter}
        progress={progress}
        phaseLabel={screen === 'q' && path ? phaseLabel : screen === 'photos' ? 'After payment' : null}
        sections={headerSections}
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

          {screen === 'contact' && (
            <ContactScreen
              ref={headingRef}
              contact={contact}
              showErrors={contactTried}
              onChange={flow.setContact}
              onReview={() => flow.goToScreen('recap')}
              onSubmit={submitContact}
            />
          )}

          {screen === 'recap' && (
            <QuizSummary
              ref={headingRef}
              quizState={quizState}
              phase="before-payment"
              eyebrow="Your answers"
              title="Review or edit your answers"
              helper="Here’s what you told us. Tap Edit to change any answer."
              hasMissing={Boolean(missingPre)}
              onEdit={(id) => flow.editAnswer(id, 'recap')}
            />
          )}

          {screen === 'offer' && <OfferScreen ref={headingRef} onPreviewNext={() => flow.startAfterPayment('preview')} />}

          {screen === 'photos' && (
            <PhotoStep
              ref={headingRef}
              index={photoIndex}
              error={photoError}
              onError={setPhotoError}
              onJump={(i) => {
                setPhotoError(null);
                flow.setPhotoIndex(i, i < photoIndex ? 'back' : 'fwd');
              }}
            />
          )}

          {screen === 'final' && (
            <QuizSummary
              ref={headingRef}
              quizState={quizState}
              eyebrow="Final review"
              title="You’re all set."
              helper="Review your delivery email, answers and photos, then submit for review."
              hasMissing={Boolean(missingAll)}
              onEdit={(id) => flow.editAnswer(id, 'final')}
            >
              <DeliveryPanel
                contact={contact}
                onChange={flow.setContact}
                onEditPhoto={(i) => {
                  setPhotoError(null);
                  onUpdateState((prev) => ({ ...prev, screen: 'photos', photoIndex: i, returnTo: 'final' }));
                }}
              />
            </QuizSummary>
          )}

          {screen === 'submitted' && <SubmittedScreen ref={headingRef} firstName={contact.firstName} onClose={onClose} />}
        </div>
      </div>

      {screen === 'q' && (
        <QuizFooter
          showBack={flow.canGoBack}
          backLabel={flow.returnTo ? 'Review' : 'Back'}
          primaryLabel={flow.returnTo ? 'Save changes' : 'Continue'}
          error={flow.error}
          onBack={flow.goBack}
          onPrimary={flow.goNext}
        />
      )}

      {screen === 'contact' && (
        <QuizFooter
          showBack
          primaryLabel="Continue"
          onBack={() => backToLastQuestion('before-payment')}
          onPrimary={submitContact}
        />
      )}

      {screen === 'recap' && (
        <QuizFooter
          showBack
          primaryLabel={missingPre ? 'Answer remaining questions' : 'Continue'}
          onBack={() => flow.goToScreen('contact', 'back')}
          onPrimary={missingPre ? () => flow.answerRemaining('recap') : () => flow.goToScreen('contact')}
        />
      )}

      {screen === 'offer' && (
        <QuizFooter showBack primaryLabel="" hidePrimary onBack={() => flow.goToScreen('contact', 'back')} onPrimary={() => undefined} />
      )}

      {screen === 'photos' && (
        <QuizFooter
          showBack={photoIndex > 0 || quizState.returnTo === 'final'}
          backLabel={quizState.returnTo === 'final' ? 'Review' : 'Back'}
          primaryLabel={quizState.returnTo === 'final' && photosDone ? 'Save changes' : 'Continue'}
          onBack={() => {
            setPhotoError(null);
            if (quizState.returnTo === 'final') onUpdateState((prev) => ({ ...prev, screen: 'final', returnTo: null }));
            else flow.setPhotoIndex(photoIndex - 1, 'back');
          }}
          onPrimary={photoNext}
        />
      )}

      {screen === 'final' && (
        <QuizFooter
          showBack
          primaryLabel={missingAll ? 'Answer remaining questions' : !photosDone ? 'Add missing photos' : 'Submit for review'}
          onBack={() => backToLastQuestion('after-payment')}
          onPrimary={
            missingAll
              ? () => flow.answerRemaining('final')
              : !photosDone
                ? () => onUpdateState((prev) => ({ ...prev, screen: 'photos', photoIndex: missingPhoto, returnTo: 'final' }))
                : () => flow.goToScreen('submitted')
          }
        />
      )}
    </div>
  );
}
