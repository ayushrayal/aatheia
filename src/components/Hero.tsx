import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_META_POINTS } from '../data/navigation';
import { gsap, prefersReducedMotion } from '../lib/motion';

interface HeroProps {
  onOpenQuiz: () => void;
}

export function Hero({ onOpenQuiz }: HeroProps) {
  const accentRef = useRef<HTMLElement>(null);

  // "Your direction." — a soft left-to-right text reveal (no underline).
  useEffect(() => {
    const el = accentRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      el,
      { clipPath: 'inset(-15% 100% -25% 0%)', opacity: 0.4 },
      {
        clipPath: 'inset(-15% -6% -25% 0%)',
        opacity: 1,
        duration: 1.3,
        delay: 0.55,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
      }
    );
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="hero">
      <div className="w">
        <div className="hero-copy">
          <div className="eb">Personal style guide · For him &amp; her</div>
          <h1 className="h h1">
            Your style.
            <br />
            Your features.
            <br />
            <em className="hero-accent" ref={accentRef}>
              Your direction.
            </em>
          </h1>
          <p className="lead">
            <span className="lead-full">
              A personalised style guide built around your face, proportions and everyday
              life. Hair, grooming, outfits, colours, accessories, skin and fragrance,
              together in one beautifully designed PDF.
            </span>
            <span className="lead-short">
              A personalised style guide built around your face, proportions and everyday
              life, in one beautifully designed PDF.
            </span>
          </p>
          <div className="acts">
            <button type="button" className="btn" onClick={onOpenQuiz}>
              Start your style quiz <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a className="btn btn--outline" href="#inside">
              Explore the guide
            </a>
          </div>
          <div className="mp">
            {HERO_META_POINTS.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>

        <div className="cl">
          <img
            alt="Man in a blue knit vest and white shirt"
            className="m"
            src="/assets/difference/him-style-direction.webp"
            fetchPriority="high"
          />
          <img
            alt="Woman with a textured cut and leather jacket"
            className="s"
            src="/assets/difference/her-style-direction.webp"
            decoding="async"
          />
          <span className="tg" style={{ left: '50%', top: '5%' }}>
            Hair
          </span>
          <span className="tg" style={{ left: '30%', top: '17%' }}>
            Eyewear
          </span>
          <span className="tg" style={{ left: '52%', top: '62%' }}>
            Colour
          </span>
        </div>
      </div>
    </section>
  );
}
