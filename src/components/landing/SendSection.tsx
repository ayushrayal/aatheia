import { useEffect, useRef } from 'react';
import { DELIVERY_STEPS, EXAMPLE_SHOTS } from '../../data/landing/send';
import { ScrollTrigger, gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { Crop, RevealHeading } from './shared';

/** What the customer sends, and what happens after that. */
export function SendSection() {
  const { who, calm } = useLanding();
  const shotsRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (calm) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        pathRef.current,
        { '--g': 0 },
        {
          '--g': 1,
          ease: 'none',
          scrollTrigger: { trigger: pathRef.current, start: 'top 82%', end: 'bottom 62%', scrub: 0.5 },
        }
      );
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
        <div className="shots" ref={shotsRef}>
          {EXAMPLE_SHOTS[who].map((shot) => (
            <figure key={`${who}-${shot.caption}`} className={shot.body ? 'bd' : undefined}>
              {shot.crop ? (
                <Crop src={shot.src} alt={shot.alt} style={shot.crop} />
              ) : (
                <img className="f" loading="lazy" src={shot.src} alt={shot.alt} />
              )}
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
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
