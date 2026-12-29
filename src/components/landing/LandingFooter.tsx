import { useEffect, useRef } from 'react';
import { FOOTER_POLICIES } from '../../data/landing/navigation';
import { gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { PolicyLink } from './shared';

export function LandingFooter() {
  const { calm, continueQuiz } = useLanding();
  const footerRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (calm) return;
    const tween = gsap.from(markRef.current, {
      yPercent: 60,
      ease: 'none',
      scrollTrigger: { trigger: footerRef.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.revert();
    };
  }, [calm]);

  return (
    <footer ref={footerRef}>
      <div className="wrap">
        <div className="lk">
          <button type="button" onClick={continueQuiz}>
            Continue my guide
          </button>
          {FOOTER_POLICIES.map(({ key, label }) => (
            <PolicyLink key={key} policy={key}>
              {label}
            </PolicyLink>
          ))}
        </div>
        <p className="fp">
          The guide is AI-assisted styling guidance for adults. It isn’t a medical assessment or a promise that every
          option will suit you. The before and after styling on this page is illustrative.
        </p>
      </div>
      <div className="mark" aria-hidden="true" ref={markRef}>
        Aatheia
      </div>
    </footer>
  );
}
