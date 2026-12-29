import { useEffect, useRef } from 'react';
import { DELIVERY_STEPS, EXAMPLE_SHOTS } from '../../data/landing/send';
import { findAll } from '../../lib/landing/dom';
import { createMarqueeEngine } from '../../lib/landing/marqueeEngine';
import { clamp, damp } from '../../lib/landing/math';
import { ScrollTrigger, gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { Crop, RevealHeading } from './shared';

/** The two copies of the photos make the row on phones endless (marqueeEngine.ts). */
const COPIES = [0, 1];

/** On phones the line fills down to this height of the screen. */
const READING_LINE = 0.6;

/** What the customer sends, and what happens after that. */
export function SendSection() {
  const { who, calm, isCovered } = useLanding();
  const reelRef = useRef<HTMLDivElement>(null);
  const shotsRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<HTMLOListElement>(null);
  const covered = useRef(isCovered);

  useEffect(() => {
    covered.current = isCovered;
  }, [isCovered]);

  useEffect(() => {
    if (calm || !reelRef.current) return;
    const engine = createMarqueeEngine(reelRef.current, () => covered.current);
    return () => engine.destroy();
  }, [who, calm]);

  // The photos rise into view once.
  useEffect(() => {
    if (calm) return;
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: shotsRef.current,
        start: 'top 82%',
        once: true,
        onEnter: () =>
          gsap.fromTo(
            shotsRef.current?.children ?? [],
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 1,
              stagger: 0.08,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
            }
          ),
      });
    });
    return () => context.revert();
  }, [calm]);

  // The line along the steps fills up with the scroll.
  useEffect(() => {
    const path = pathRef.current;
    if (calm || !path) return;
    const media = gsap.matchMedia();
    media.add('(min-width: 900px)', () => {
      gsap.fromTo(
        path,
        { '--g': 0 },
        {
          '--g': 1,
          ease: 'none',
          scrollTrigger: { trigger: path, start: 'top 82%', end: 'bottom 62%', scrub: 0.5 },
        }
      );
    });
    // Phones: read straight from the screen, so the end of the line always
    // sits beside the step being read.
    media.add('(max-width: 899px)', () => {
      const steps = findAll(path, 'li');
      let filled = -1;
      const tick = (_time: number, delta: number) => {
        const box = path.getBoundingClientRect();
        if (filled >= 0 && (box.top > window.innerHeight * 1.5 || box.bottom < -window.innerHeight)) return;
        const target = clamp((window.innerHeight * READING_LINE - box.top) / box.height);
        const next = filled < 0 ? target : damp(filled, target, Math.min(delta, 50), 90);
        if (next === filled) return;
        filled = next;
        path.style.setProperty('--g', filled.toFixed(4));
        steps.forEach((step) => step.classList.toggle('todo', step.offsetTop + 8 > filled * box.height));
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        path.style.removeProperty('--g');
        steps.forEach((step) => step.classList.remove('todo'));
      };
    });
    return () => media.revert();
  }, [calm]);

  return (
    <section className="send" id="send">
      <div className="wrap">
        <div className="top2">
          <RevealHeading className="rv">What we need from you: seven photos and honest answers</RevealHeading>
          <p className="lede">
            No studio, no stylist, no good hair day. Plain clothes, plain light. The site shows you each shot before
            you take it.
          </p>
        </div>
        <div className="reel" data-auto={calm ? undefined : ''} ref={reelRef}>
          <div className="shots" ref={shotsRef}>
            {COPIES.flatMap((copy) =>
              EXAMPLE_SHOTS[who].map((shot) => (
                <figure
                  key={`${who}-${copy}-${shot.caption}`}
                  className={[shot.body && 'bd', copy && 'again'].filter(Boolean).join(' ') || undefined}
                  aria-hidden={copy ? true : undefined}
                >
                  {shot.crop ? (
                    <Crop src={shot.src} alt={shot.alt} style={shot.crop} />
                  ) : (
                    <img className="f" loading="lazy" src={shot.src} alt={shot.alt} />
                  )}
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))
            )}
          </div>
        </div>
        <ol className="path" ref={pathRef}>
          {DELIVERY_STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
