import { Fragment, forwardRef } from 'react';
import { getStageLabel, idsOnScreen } from '../../data/quiz';
import type { QuizAnswers, QuizAnswerValue, QuizPath, QuizQuestion } from '../../types/quiz';
import { QuestionControls } from './QuestionControls';

interface QuestionScreenProps {
  question: QuizQuestion;
  answers: QuizAnswers;
  path: QuizPath | null;
  direction: 'fwd' | 'back';
  onToggle: (questionId: string, value: string) => void;
  onSetValue: (questionId: string, value: QuizAnswerValue | undefined) => void;
  onSubmit: () => void;
}

/** Emphasise NOT / NEVER / WOULDN’T / AVOID the way the reference questionnaire does. */
function renderQuestionText(text: string) {
  return text.split(/\b(NOT|NEVER|WOULDN’T|AVOID)\b/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>
  );
}

/** Interface hint describing how to answer (not part of the question wording). */
function selectionHint(q: QuizQuestion): string | null {
  if (q.exclusion || q.id === 'B03') return null;
  if (q.kind === 'single') return 'Choose one';
  if (q.kind === 'multi') return 'Choose all that apply';
  return null;
}

export const QuestionScreen = forwardRef<HTMLHeadingElement, QuestionScreenProps>(
  function QuestionScreen({ question, answers, path, direction, onToggle, onSetValue, onSubmit }, headingRef) {
    const q = question;
    const hint = selectionHint(q);
    const exclusionEmpty =
      q.exclusion &&
      idsOnScreen(q.id).every((id) => {
        const v = answers[id];
        return !Array.isArray(v) || v.length === 0;
      });
    const b03Count = Array.isArray(answers.B03) ? answers.B03.filter((v) => v !== 'Not sure').length : 0;
    const wide = q.kind === 'coverage_groups' || q.id.startsWith('G0');

    return (
      <div
        className={`qz-screen qz-screen--${direction}${wide ? ' qz-screen--wide' : ''}`}
        data-question-id={q.id}
      >
        <div className="qz-head">
          <p className="qz-eyebrow">{getStageLabel(q.id)}</p>
          <h2 className="qz-title" id="qz-title" ref={headingRef} tabIndex={-1}>
            {renderQuestionText(q.question)}
          </h2>
          <p className="qz-helper">{q.helper}</p>
          {q.id === 'B03' && (
            <p className="qz-helper qz-helper--count">Choose all that describe you · {b03Count} selected</p>
          )}
          {q.extraHelper && <p className="qz-helper qz-helper--extra">{q.extraHelper}</p>}
          {hint && <p className="qz-hint">{hint}</p>}
        </div>

        <QuestionControls
          screenId={q.id}
          answers={answers}
          path={path}
          labelledBy="qz-title"
          onToggle={onToggle}
          onSetValue={onSetValue}
          onSubmit={onSubmit}
        />

        {exclusionEmpty && (
          <p className="qz-status" role="status">
            Nothing to rule out? Just tap Continue.
          </p>
        )}
      </div>
    );
  }
);
