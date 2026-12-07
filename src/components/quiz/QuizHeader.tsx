import { X } from 'lucide-react';

interface QuizHeaderProps {
  /** Text for the right-hand counter, e.g. "Question 9 of 35". */
  counter: string;
  /** 0–1 */
  progress: number;
  sections: string[];
  currentSection: string | null;
  onClose: () => void;
}

/** Top bar: brand, progress through the active journey, section stepper and close. */
export function QuizHeader({ counter, progress, sections, currentSection, onClose }: QuizHeaderProps) {
  const currentIndex = currentSection ? sections.indexOf(currentSection) : sections.length;
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  return (
    <div className="qz-top">
      <div className="qz-top__bar">
        <span className="logo qz-top__logo">AATHEIA</span>
        <span className="qz-top__count" aria-live="polite">
          {counter.startsWith('Question ') ? (
            <>
              <span className="qz-top__count-word">Question </span>
              {counter.slice('Question '.length)}
            </>
          ) : (
            counter
          )}
        </span>
        <button type="button" aria-label="Close quiz" className="btn-icon qz-top__close" onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div
        className="qz-progress"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <i style={{ transform: `scaleX(${pct / 100})` }} />
      </div>

      {currentSection && (
        <p className="qz-top__section" aria-hidden="true">
          <span>{currentSection}</span>
          {sections.length > 1 && (
            <span className="qz-top__dots">
              {sections.map((s, i) => (
                <i key={s} className={i < currentIndex ? 'is-done' : i === currentIndex ? 'is-current' : ''} />
              ))}
            </span>
          )}
        </p>
      )}

      {sections.length > 1 && (
        <ol className="qz-steps" aria-label="Sections">
          {sections.map((s, i) => (
            <li
              key={s}
              className={i < currentIndex ? 'is-done' : i === currentIndex ? 'is-current' : ''}
              aria-current={i === currentIndex ? 'step' : undefined}
            >
              {s}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
