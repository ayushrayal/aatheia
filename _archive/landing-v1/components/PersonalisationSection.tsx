import { useEffect, useRef } from 'react';
import { ArrowRight, Images, ListChecks, UserRound } from 'lucide-react';
import {
  APPROACH_PILLARS,
  PERSONALISATION_INPUTS,
  PERSONALISATION_OUTPUTS,
} from '../data/process';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion';

const PILLAR_ICONS = [UserRound, Images, ListChecks];

/**
 * How personal information becomes practical guidance:
 * what you share → becomes → your guide, then the three ideas behind it.
 */
export function PersonalisationSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const chips = gsap.utils.toArray<HTMLElement>('.pz-chip');
      const outs = gsap.utils.toArray<HTMLElement>('.pz-out li');
      const link = root.querySelector('.pz-link');
      const cards = gsap.utils.toArray<HTMLElement>('.pz-card');
      const thread = root.querySelector('.pz-thread');

      gsap.set([chips, outs], { opacity: 0, y: 10 });
      if (link) gsap.set(link, { opacity: 0 });
      ScrollTrigger.create({
        trigger: '.pz-flow',
        start: 'top 80%',
        once: true,
        onEnter: () => {
          const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
          tl.to(chips, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 })
            .to(link, { opacity: 1, duration: 0.5 }, '-=0.15')
            .fromTo('.pz-link__line', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power3.inOut' }, '<')
            .to(outs, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, '-=0.2');
        },
      });

      gsap.set(cards, { opacity: 0, y: 24 });
      ScrollTrigger.create({
        trigger: '.pz-cards',
        start: 'top 82%',
        once: true,
        onEnter: () => {
          const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
          if (thread) tl.fromTo(thread, { '--draw': 0 }, { '--draw': 1, duration: 0.9, ease: 'power2.inOut' });
          tl.to(cards, { opacity: 1, y: 0, duration: 0.7, stagger: 0.14, clearProps: 'transform' }, 0.1);
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="pz bt" ref={rootRef}>
      <div className="w">
        <div className="pz-head">
          <div className="eb">Personalisation</div>
          <h2 className="h h2 rv">
            Not generic advice.
            <br />
            <em>A direction shaped around you.</em>
          </h2>
        </div>

        <div className="pz-flow">
          <div className="pz-panel pz-in">
            <span className="pz-label">What you share</span>
            <ul>
              {PERSONALISATION_INPUTS.map((item) => (
                <li key={item} className="pz-chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="pz-link" aria-hidden="true">
            <span className="pz-link__line" />
            <span className="pz-link__tag">
              becomes <ArrowRight size={14} />
            </span>
          </div>

          <div className="pz-panel pz-out">
            <span className="pz-label">Your guide</span>
            <ol>
              {PERSONALISATION_OUTPUTS.map((item) => (
                <li key={item.num}>
                  <span>{item.num}</span>
                  {item.label}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="pz-approach">
          <div className="pz-approach__intro">
            <div className="eb">Expertise &amp; approach</div>
            <p className="lead">
              Aatheia uses your quiz answers and submitted photos to shape a practical style
              direction. The guide explains what is recommended, why it may suit your
              preferences, and how to put it into practice.
            </p>
          </div>

          <div className="pz-cards">
            <span className="pz-thread" aria-hidden="true" />
            {APPROACH_PILLARS.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i] ?? UserRound;
              return (
                <article key={pillar.title} className="pz-card">
                  <span className="pz-card__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
