import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion';

interface FinalCtaSectionProps {
  onOpenQuiz: () => void;
}

export function FinalCtaSection({ onOpenQuiz }: FinalCtaSectionProps) {
  const rootRef = useRef<HTMLElement>(null);

  // The portrait opens from the bottom as the section arrives.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const frame = root.querySelector('.fc__frame');
      const img = root.querySelector('.fc__frame img');
      if (!frame || !img) return;
      gsap.set(frame, { clipPath: 'inset(18% 0% 0% 0% round 24px)' });
      gsap.set(img, { scale: 1.08 });
      ScrollTrigger.create({
        trigger: root,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          gsap.to(frame, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.1, ease: 'power3.out' });
          gsap.to(img, { scale: 1, duration: 1.4, ease: 'power3.out' });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="fc dk" ref={rootRef}>
      <div className="w fc__grid">
        <div className="fc__copy">
          <div className="eb">Your guide starts with the quiz</div>
          <h2 className="h fc__title rv">
            Make your next impression <em>your own.</em>
          </h2>
          <p className="lead">Your features. Your preferences. Your personal style direction.</p>
          <div className="fc__acts">
            <button type="button" className="btn" onClick={onOpenQuiz}>
              Start your style quiz <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a className="fc__secondary" href="#sample">
              See the sample guide
            </a>
          </div>
        </div>
        <div className="fc__frame">
          <img src="/assets/images/i1.jpg" alt="" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
