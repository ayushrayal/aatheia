import { ArrowLeft, ArrowRight } from 'lucide-react';

interface QuizFooterProps {
  showBack: boolean;
  backLabel?: string;
  primaryLabel: string;
  /** Hide the primary button (the screen carries its own actions). */
  hidePrimary?: boolean;
  error?: string | null;
  onBack: () => void;
  onPrimary: () => void;
}

/** Sticky action bar, kept within thumb reach on phones. */
export function QuizFooter({
  showBack,
  backLabel = 'Back',
  primaryLabel,
  hidePrimary = false,
  error,
  onBack,
  onPrimary,
}: QuizFooterProps) {
  return (
    <div className="qz-foot">
      <p className="qz-foot__error" role="alert" aria-live="assertive">
        {error ?? ''}
      </p>
      <div className="qz-foot__row">
        {showBack ? (
          <button type="button" className="btn btn--outline qz-back" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{backLabel}</span>
          </button>
        ) : (
          <span className="qz-back qz-back--placeholder" aria-hidden="true" />
        )}
        {!hidePrimary && (
          <button type="button" className="btn qz-continue" onClick={onPrimary}>
            <span>{primaryLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
