import { useState } from 'react';
import { FAQS } from '../../data/landing/faq';
import { SUPPORT_EMAIL } from '../../data/landing/navigation';
import { ScrollTrigger } from '../../lib/motion';
import { PolicyLink, RevealHeading } from './shared';

/** Several answers can stay open, so nothing above the tapped question moves. */
export function FaqSection() {
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set());

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <div>
          <RevealHeading className="rv">Fair questions</RevealHeading>
          <p className="lede" style={{ marginTop: 22 }}>
            Not here? Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We reply within 24 hours.
          </p>
        </div>
        <div
          onTransitionEnd={(e) => {
            // The page below has moved: let the scroll animations measure again.
            if (e.propertyName === 'grid-template-rows') ScrollTrigger.refresh(true);
          }}
        >
          {FAQS.map((faq, i) => {
            const isOpen = open.has(i);
            return (
              <div key={faq.question} className={isOpen ? 'q on' : 'q'}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`a${i}`} onClick={() => toggle(i)}>
                    <span>{faq.question}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div className="a" id={`a${i}`}>
                  <div>
                    <p>
                      {faq.answer.map((part) =>
                        typeof part === 'string' ? (
                          part
                        ) : (
                          <PolicyLink key={part.label} policy={part.policy}>
                            {part.label}
                          </PolicyLink>
                        )
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
