import { forwardRef } from 'react';
import { Pencil } from 'lucide-react';
import { QUIZ_CATALOG, formatAnswer, getRoute, getStageLabel, idsOnScreen } from '../../data/quiz';
import type { QuizPath, QuizState } from '../../types/quiz';

interface QuizSummaryProps {
  quizState: QuizState;
  path: QuizPath | null;
  hasMissing: boolean;
  onEdit: (questionId: string) => void;
}

/** "Quiz complete" screen: a first look plus every answer, grouped by section. */
export const QuizSummary = forwardRef<HTMLHeadingElement, QuizSummaryProps>(function QuizSummary(
  { quizState, path, hasMissing, onEdit },
  headingRef
) {
  const ids = getRoute(quizState.answers).flatMap((id) => idsOnScreen(id));
  const groups = ids.reduce<Array<{ section: string; ids: string[] }>>((acc, id) => {
    const section = getStageLabel(id);
    const last = acc[acc.length - 1];
    if (last && last.section === section) last.ids.push(id);
    else acc.push({ section, ids: [id] });
    return acc;
  }, []);

  const pathLabel = path === 'women' ? 'Feminine styling' : 'Masculine styling';
  const changeLabel = formatAnswer('C01', quizState);
  const occasions = Array.isArray(quizState.answers.C04) ? quizState.answers.C04 : [];

  return (
    <div className="qz-screen qz-screen--fwd qz-summary">
      <div className="qz-head">
        <p className="qz-eyebrow">Quiz complete</p>
        <h2 className="qz-title" ref={headingRef} tabIndex={-1}>
          Your style journey starts here.
        </h2>
        <p className="qz-helper">Here’s what you told us. Tap Edit to change any answer.</p>
      </div>

      <div className="qz-firstlook">
        <span className="qz-firstlook__eyebrow">A first look</span>
        <p className="qz-firstlook__title">
          {pathLabel}
          {changeLabel !== '–' ? ` · ${changeLabel}` : ''}
        </p>
        {occasions.length > 0 && (
          <ul className="qz-firstlook__chips">
            {occasions.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        )}
        <p className="qz-firstlook__note">
          Your answers set the direction. Your photos help personalise the recommendations. This
          is an early preference summary, not a final feature assessment.
        </p>
      </div>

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
