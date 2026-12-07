import { ArrowRight } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenQuiz: () => void;
}

export function FinalCtaSection({ onOpenQuiz }: FinalCtaSectionProps) {
  return (
    <section className="cta dk">
      <img alt="" src="/assets/images/i1.jpg" />
      <div className="w">
        <h2 className="h h1 rv">
          Make your next
          <br />
          impression <em>your own.</em>
        </h2>
        <p className="lead" style={{ margin: '22px 0 32px' }}>
          Your features. Your preferences. Your personal style direction.
        </p>
        <button type="button" className="btn" onClick={onOpenQuiz}>
          Start your style quiz <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
