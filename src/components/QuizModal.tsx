import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { PHOTO_GUIDELINES, QUIZ_QUESTIONS } from '../data/quiz';
import type {
  QuizImageOption,
  QuizState,
  QuizSwatchOption,
} from '../types';

interface QuizModalProps {
  isOpen: boolean;
  quizState: QuizState;
  onUpdateState: (updater: (prev: QuizState) => QuizState) => void;
  onClose: () => void;
}

function getOptionLabel(
  option: string | QuizImageOption | QuizSwatchOption
): string {
  return typeof option === 'string' ? option : option.label;
}

export function QuizModal({
  isOpen,
  quizState,
  onUpdateState,
  onClose,
}: QuizModalProps) {
  const [direction, setDirection] = useState<'' | 'bk'>('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (!isOpen) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [isOpen, quizState.step, quizState.screen]);

  if (!isOpen) return null;

  const { answers, step, screen } = quizState;
  const currentQuestion = QUIZ_QUESTIONS[step];
  const selectedAnswer = answers[step];

  const getAnswerLabel = (questionIndex: number): string => {
    const chosen = answers[questionIndex];
    if (chosen === null) return '–';
    const opt = QUIZ_QUESTIONS[questionIndex].options[chosen];
    return opt ? getOptionLabel(opt) : '–';
  };

  const handleSelectOption = (optionIndex: number) => {
    onUpdateState((prev) => {
      const nextAnswers = [...prev.answers];
      nextAnswers[prev.step] = optionIndex;
      return { ...prev, answers: nextAnswers };
    });
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    setDirection('');
    onUpdateState((prev) => {
      if (prev.step < QUIZ_QUESTIONS.length - 1) {
        return { ...prev, step: prev.step + 1 };
      }
      return { ...prev, screen: 'done' };
    });
  };

  const handleBack = () => {
    if (step === 0) return;
    setDirection('bk');
    onUpdateState((prev) => ({ ...prev, step: Math.max(0, prev.step - 1) }));
  };

  const progressWidth =
    screen === 'q' ? `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` : '100%';

  const headerCounterText =
    screen === 'q'
      ? `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`
      : screen === 'done'
        ? 'Quiz complete'
        : screen === 'photo'
          ? 'Step 2 of 3 · Photos'
          : 'Step 3 of 3 · Payment';

  const focusChoice = answers[1];
  const emphasisChapters =
    focusChoice === 0
      ? ['Hair']
      : focusChoice === 1
        ? ['Brows', 'Beard', 'Skin']
        : focusChoice === 2
          ? ['Outfits', 'Colours']
          : ['All eight chapters'];

  return (
    <div
      aria-label="Style quiz"
      aria-modal="true"
      className="quiz-overlay"
      role="dialog"
    >
      <div className="qt">
        <span className="logo">AATHEIA</span>
        <span className="qc">{headerCounterText}</span>
        <button
          type="button"
          aria-label="Close quiz"
          className="btn-icon"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="bar2">
        <i style={{ width: progressWidth }} />
      </div>

      <div className="qm" ref={scrollContainerRef}>
        <div className="qb">
          {screen === 'q' && (
            <div
              key={`q-${step}`}
              className={`qa${direction === 'bk' ? ' bk' : ''}`}
            >
              <h2 ref={headingRef} tabIndex={-1}>
                {currentQuestion.title}
              </h2>
              <p className="hint">{currentQuestion.hint}</p>

              {currentQuestion.type === 'img' ? (
                <div
                  className="oi"
                  role="radiogroup"
                  aria-label={currentQuestion.title}
                >
                  {(currentQuestion.options as QuizImageOption[]).map(
                    (opt, idx) => {
                      const isChecked = selectedAnswer === idx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          className="im"
                          role="radio"
                          aria-checked={isChecked}
                          onClick={() => handleSelectOption(idx)}
                        >
                          <img src={opt.imageSrc} alt="" />
                          <span>{opt.label}</span>
                          {isChecked && (
                            <div className="im-check" aria-hidden="true">
                              <Check size={16} />
                            </div>
                          )}
                        </button>
                      );
                    }
                  )}
                </div>
              ) : (
                <div
                  className={`opts${
                    currentQuestion.options.length === 3 ||
                    currentQuestion.type === 'sw'
                      ? ''
                      : ' two'
                  }`}
                  role="radiogroup"
                  aria-label={currentQuestion.title}
                >
                  {currentQuestion.options.map((opt, idx) => {
                    const isChecked = selectedAnswer === idx;
                    const label = getOptionLabel(opt);
                    const colors =
                      currentQuestion.type === 'sw'
                        ? (opt as QuizSwatchOption).colors
                        : null;

                    return (
                      <button
                        key={label}
                        type="button"
                        className="opt"
                        role="radio"
                        aria-checked={isChecked}
                        onClick={() => handleSelectOption(idx)}
                      >
                        <i className="d" />
                        {label}
                        {colors && (
                          <span className="sq">
                            {colors.map((hex) => (
                              <i key={hex} style={{ background: hex }} />
                            ))}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {screen === 'done' && (
            <div key="screen-done" className="qa">
              <div className="eb">Quiz complete</div>
              <h2 ref={headingRef} tabIndex={-1}>
                Your style journey starts here.
              </h2>
              <p className="hint">
                Here’s what you told us. Tap Edit to change any answer.
              </p>

              <div className="pvw">
                <span className="eb" style={{ margin: 0 }}>
                  A first look
                </span>
                <b>
                  A {getAnswerLabel(9).toLowerCase()},{' '}
                  {getAnswerLabel(2).toLowerCase()} starting point
                </b>
                <div className="chips">
                  {emphasisChapters.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
                <p className="small" style={{ margin: '12px 0 0' }}>
                  Your answers set the direction. Your photos help personalise the
                  recommendations. This is an early preference summary, not a final
                  feature assessment.
                </p>
              </div>

              <div className="sum">
                {QUIZ_QUESTIONS.map((q, idx) => (
                  <div key={q.id}>
                    <span>{q.shortLabel}</span>
                    <b>{getAnswerLabel(idx)}</b>
                    <button
                      type="button"
                      className="btn-link btn-link--plain"
                      style={{ color: 'var(--blue)' }}
                      onClick={() => {
                        setDirection('bk');
                        onUpdateState((prev) => ({
                          ...prev,
                          step: idx,
                          screen: 'q',
                        }));
                      }}
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>

              <div className="act2">
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setDirection('');
                    onUpdateState((prev) => ({ ...prev, screen: 'photo' }));
                  }}
                >
                  Continue to photo submission{' '}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {screen === 'photo' && (
            <div key="screen-photo" className="qa">
              <div className="eb">Your photos</div>
              <h2 ref={headingRef} tabIndex={-1}>
                A clearer picture of you.
              </h2>
              <p className="hint">
                Use these photo guidelines when the secure upload step is connected.
                This local preview does not upload or store images.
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
                Privacy before upload: Aatheia must publish its verified photo access,
                storage and deletion policy before collecting personal photos. No upload
                is active in this prototype.
              </p>

              <div className="act2">
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => {
                    setDirection('bk');
                    onUpdateState((prev) => ({ ...prev, screen: 'done' }));
                  }}
                >
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setDirection('');
                    onUpdateState((prev) => ({ ...prev, screen: 'pay' }));
                  }}
                >
                  Continue to payment <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {screen === 'pay' && (
            <div key="screen-pay" className="qa">
              <h2 ref={headingRef} tabIndex={-1}>
                Your personal style guide
              </h2>
              <p className="note">
                Checkout preview only. No payment is taken and no order is submitted in
                this website prototype.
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
                  onClick={() => {
                    setDirection('bk');
                    onUpdateState((prev) => ({ ...prev, screen: 'photo' }));
                  }}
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
        <div className="qf">
          <button
            type="button"
            className="btn btn--outline"
            style={{ visibility: step > 0 ? 'visible' : 'hidden' }}
            onClick={handleBack}
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back
          </button>
          <button
            type="button"
            className="btn"
            disabled={selectedAnswer === null}
            onClick={handleNext}
          >
            {step === QUIZ_QUESTIONS.length - 1 ? 'See my summary' : 'Continue'}{' '}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
