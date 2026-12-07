import { ArrowRight, Check } from 'lucide-react';
import { DISPLAY_PRICE, PRICING_INLUSIONS } from '../data/pricing';
import type { PolicyKey } from '../types';

interface PricingSectionProps {
  onOpenQuiz: () => void;
  onOpenPolicy: (key: PolicyKey) => void;
}

/** "No subscription" is stated beside the price, so it is not repeated in the list. */
const INCLUDED = PRICING_INLUSIONS.filter((item) => item !== 'No subscription');

export function PricingSection({ onOpenQuiz, onOpenPolicy }: PricingSectionProps) {
  return (
    <section className="pr dk" id="price">
      <div className="w pr__grid">
        <div className="pr__intro">
          <div className="eb">Pricing</div>
          <h2 className="h h2 rv">
            One guide.
            <br />
            <em>Yours to keep.</em>
          </h2>
          <p className="lead">
            A considered personal style direction, built around your answers, photos and
            everyday life.
          </p>
        </div>

        <div className="pr__card rv">
          <div className="pr__top">
            <span className="pr__name">Aatheia personal guide</span>
            <span className="pr__tag">One-time</span>
          </div>

          <div className="pr__price" aria-label={`${DISPLAY_PRICE.amount} US dollars`}>
            <span className="pr__sym">{DISPLAY_PRICE.symbol}</span>
            <span className="pr__amt">{DISPLAY_PRICE.amount}</span>
            <span className="pr__cur">{DISPLAY_PRICE.currency}</span>
          </div>
          <p className="pr__terms">One-time payment · No subscription</p>
          <p className="pr__fx">{DISPLAY_PRICE.checkoutNote}</p>

          <ul className="pr__list">
            {INCLUDED.map((item) => (
              <li key={item}>
                <Check size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button type="button" className="btn pr__cta" onClick={onOpenQuiz}>
            Start your style quiz <ArrowRight size={16} aria-hidden="true" />
          </button>

          <div className="pr__links">
            <span>Free to start the quiz</span>
            <button type="button" className="btn-link" onClick={() => onOpenPolicy('Refunds')}>
              Refund policy
            </button>
            <button type="button" className="btn-link" onClick={() => onOpenPolicy('Contact')}>
              Contact support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
