import { ArrowRight } from 'lucide-react';
import { PRICING_INLUSIONS } from '../data/pricing';
import type { PolicyKey } from '../types';

interface PricingSectionProps {
  onOpenQuiz: () => void;
  onOpenPolicy: (key: PolicyKey) => void;
}

export function PricingSection({ onOpenQuiz, onOpenPolicy }: PricingSectionProps) {
  return (
    <section className="pc dk" id="price">
      <div className="w">
        <div>
          <div className="eb">Pricing</div>
          <div className="amt rv">₹1,499</div>
          <p className="small" style={{ marginTop: 14 }}>
            One-time payment · No subscription
          </p>
          <p className="lead" style={{ marginTop: 24 }}>
            A considered personal style direction, built around your answers, photos and
            everyday life.
          </p>
        </div>

        <div>
          <div className="cmp">
            <div>
              <span>Aatheia personal guide</span>
              <b>₹1,499</b>
            </div>
          </div>

          <ul className="inc">
            {PRICING_INLUSIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <button type="button" className="btn" onClick={onOpenQuiz}>
            Start your style quiz <ArrowRight size={16} aria-hidden="true" />
          </button>

          <div className="rr">
            <span>Free to start the quiz</span>
            <button
              type="button"
              className="btn-link"
              onClick={() => onOpenPolicy('Refunds')}
            >
              Refund policy
            </button>
            <button
              type="button"
              className="btn-link"
              onClick={() => onOpenPolicy('Contact')}
            >
              Contact support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
