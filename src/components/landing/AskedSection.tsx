import { useLayoutEffect, useRef } from 'react';
import { ASKED } from '../../data/landing/asked';
import type { Chip } from '../../data/landing/asked';
import { gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { RevealHeading } from './shared';

function ChipPicture({ chip }: { chip: Chip }) {
  return (
    <span className={chip.src ? 'chip' : 'chip sw'} aria-hidden="true">
      {chip.src && <img loading="lazy" alt="" src={chip.src} style={chip.style} />}
    </span>
  );
}

/** The questions people really ask, with pictures inside the words. */
export function AskedSection() {
  const { who, calm } = useLanding();
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    if (calm || !listRef.current) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('li').forEach((li, i) => {
        gsap.fromTo(
          li,
          { opacity: 0.1, x: i % 2 ? 60 : -60 },
          {
            opacity: 1,
            x: 0,
            ease: 'none',
            scrollTrigger: { trigger: li, start: 'top 94%', end: 'top 58%', scrub: 0.5 },
          }
        );
        gsap.fromTo(
          li.querySelector('.chip'),
          { clipPath: 'inset(0 50% 0 50% round 60px)' },
          {
            clipPath: 'inset(0 0% 0 0% round 60px)',
            ease: 'none',
            scrollTrigger: { trigger: li, start: 'top 76%', end: 'top 50%', scrub: 0.5 },
          }
        );
      });
    }, listRef);
    return () => context.revert();
  }, [who, calm]);

  return (
    <section className="qs">
      <div className="wrap">
        <RevealHeading className="rv">
          You’ve asked at least one of these. To a mirror, a friend, or a search bar.
        </RevealHeading>
        <ul ref={listRef}>
          {ASKED[who].map((q) => (
            <li key={`${who}-${q.before}`} className="ask">
              {q.before}
              <ChipPicture chip={q.chip} />
              {q.after}
            </li>
          ))}
        </ul>
        <RevealHeading
          className="turn rv"
          style={{ fontSize: 'var(--h2)', lineHeight: 1, letterSpacing: '-.04em', maxWidth: '14ch' }}
        >
          Your guide answers them. In writing, with pictures.
        </RevealHeading>
      </div>
    </section>
  );
}
