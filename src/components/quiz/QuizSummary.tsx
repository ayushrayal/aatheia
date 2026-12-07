import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { Pencil } from 'lucide-react';
import { QUIZ_CATALOG, formatAnswer, getPhaseRoute, getRoute, getStageLabel, idsOnScreen } from '../../data/quiz';
import type { QuestionPhase, QuizState } from '../../types/quiz';

interface QuizSummaryProps {
  quizState: QuizState;
  /** Limit to one phase (the before-payment recap); omit for every answer. */
  phase?: QuestionPhase;
  eyebrow: string;
  title: string;
  helper: string;
  hasMissing: boolean;
  onEdit: (questionId: string) => void;
  /** Extra content shown above the answers (delivery details, photos…). */
  children?: ReactNode;
}

/** Every answer so far, grouped by section, each with an Edit button. */
export const QuizSummary = forwardRef<HTMLHeadingElement, QuizSummaryProps>(function QuizSummary(
  { quizState, phase, eyebrow, title, helper, hasMissing, onEdit, children },
  headingRef
) {
  const screens = phase ? getPhaseRoute(quizState.answers, phase) : getRoute(quizState.answers);
  const ids = screens.flatMap((id) => idsOnScreen(id));
  const groups = ids.reduce<Array<{ section: string; ids: string[] }>>((acc, id) => {
    const section = getStageLabel(id);
    const last = acc[acc.length - 1];
    if (last && last.section === section) last.ids.push(id);
    else acc.push({ section, ids: [id] });
    return acc;
  }, []);

  return (
    <div className="qz-screen qz-screen--fwd qz-summary">
      <div className="qz-head">
        <p className="qz-eyebrow">{eyebrow}</p>
        <h2 className="qz-title" ref={headingRef} tabIndex={-1}>
          {title}
        </h2>
        <p className="qz-helper">{helper}</p>
      </div>

      {children}

      {hasMissing && (
        <p className="qz-notice" role="status">
          A changed answer added new questions. Please answer them before continuing.
        </p>
      )}

      {groups.map((g) => (
        <div key={g.section + g.ids[0]} className="qz-answers" role="group" aria-label={g.section}>
          <h3 className="qz-answers__title">{g.section}</h3>
          <dl>
            {g.ids.map((id) => (
              <div key={id} className="qz-answers__row">
                <dt>{QUIZ_CATALOG[id].title}</dt>
                <dd>{formatAnswer(id, quizState)}</dd>
                <button
                  type="button"
                  className="qz-edit"
                  aria-label={`Edit ${QUIZ_CATALOG[id].title}`}
                  onClick={() => onEdit(id)}
                >
                  <Pencil size={13} aria-hidden="true" />
                  Edit
                </button>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
});
