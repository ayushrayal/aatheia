import { useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '../data/process';
import { QUIZ_LENGTH_RANGE } from '../data/quiz';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion';

/** Step 1 states the questionnaire's real length rather than a fixed count. */
const STEPS = PROCESS_STEPS.map((step, i) =>
  i === 0
    ? { ...step, description: `${QUIZ_LENGTH_RANGE.min}–${QUIZ_LENGTH_RANGE.max} quick questions.` }
    : step
);

/**
 * "How it works": a rail connects the four steps and fills as the section
 * scrolls through the viewport. Steps the fill has reached are marked as
 * done; the rest stay quiet until it arrives.
 */
export function ProcessSection() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>('.ps__step'));
    const fill = list.querySelector<HTMLElement>('.ps__fill');

    if (prefersReducedMotion() || !fill) {
      steps.forEach((s) => s.classList.add('is-done'));
      if (fill) fill.style.transform = 'none';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(steps, { opacity: 0, y: 18 });
      ScrollTrigger.create({
        trigger: list,
        start: 'top 85%',
        once: true,
        onEnter: () =>
          gsap.to(steps, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.12, clearProps: 'transform' }),
      });

      ScrollTrigger.create({
        trigger: list,
        start: 'top 72%',
        end: 'bottom 55%',
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          fill.style.setProperty('--p', p.toFixed(4));
          steps.forEach((s, i) => s.classList.toggle('is-done', p >= i / (steps.length - 1) - 0.02));
        },
      });
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ps" id="process">
      <div className="w">
        <div className="ps__head">
          <div>
            <div className="eb">How it works</div>
            <h2 className="h h2 rv">
              Four simple steps.
              <br />
              <em>About ten minutes from you.</em>
            </h2>
          </div>
        </div>

        <div className="ps__track" ref={listRef}>
          <div className="ps__rail" aria-hidden="true">
            <span className="ps__fill" />
          </div>
          <ol className="ps__list">
          {STEPS.map((step) => (
            <li key={step.number} className="ps__step">
              <span className="ps__node" aria-hidden="true" />
              <span className="ps__num">{step.number}</span>
              <div className="ps__body">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="ps__time">{step.duration}</span>
              </div>
            </li>
          ))}
          </ol>
        </div>

        <div className="ps__after">
          <p>
            <b>Not quite right?</b> One free revision is included.
          </p>
          <p className="ps__fine">
            *The 48-hour period begins after successful payment and complete submission of
            your answers and photos.
          </p>
        </div>
      </div>
    </section>
  );
}
