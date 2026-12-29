import { useLayoutEffect, useRef } from 'react';
import { HERO_FILM, PEOPLE } from '../../data/landing/people';
import { STORY } from '../../data/landing/story';
import type { StyleVars, Who } from '../../data/landing/types';
import { PRICE } from '../../data/pricing';
import { scrollPageTo } from '../../hooks/useSmoothScroll';
import { find, findAll } from '../../lib/landing/dom';
import { createStoryEngine } from '../../lib/landing/storyEngine';
import type { StoryEngine } from '../../lib/landing/storyEngine';
import { ScrollTrigger, gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { GuidePageImage, StartButton } from './shared';

/** One half of the opening: the wall, and the same person at every stage. */
function PersonPanel({ who }: { who: Who }) {
  const person = PEOPLE[who];
  return (
    <div className="panel" data-person={who}>
      <div className="hold">
        {person.stages.map((stage) => (
          <div key={stage.src} className="w" style={{ '--w': stage.wall } as StyleVars} />
        ))}
        <div className="body" style={{ aspectRatio: person.ratio }}>
          {person.stages.map((stage, i) => (
            <div key={stage.src} className="lay" style={{ '--f': stage.feather } as StyleVars}>
              <img
                src={stage.src}
                alt={i ? '' : person.alt}
                decoding="async"
                fetchPriority={i ? undefined : 'high'}
              />
              {/* Takes over from the photo once its edges are faded in (storyEngine.ts). */}
              <canvas
                hidden
                {...(i ? { 'aria-hidden': true } : { role: 'img', 'aria-label': person.alt })}
              />
            </div>
          ))}
          {who === 'her' && (
            <video src={HERO_FILM} muted playsInline preload="auto" aria-hidden="true" style={{ opacity: 0 }} />
          )}
        </div>
      </div>
    </div>
  );
}

/** The opening: hero, then the slow replay driven by scrolling. */
export function StorySection() {
  const { who, calm } = useLanding();
  const rootRef = useRef<HTMLElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<StoryEngine | null>(null);
  const story = STORY[who];
  const lastStep = story.steps.length - 1;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const veil = veilRef.current;
    if (!root || !veil) return;
    const engine = createStoryEngine(root, { calm, scrollTo: scrollPageTo });
    engineRef.current = engine;
    let alive = true;
    const context = gsap.context(() => undefined);

    const open = async () => {
      // Ask for the fonts by name: nothing may have requested them yet.
      await Promise.race([
        Promise.all([
          document.fonts.load('400 1rem "Inter Tight"'),
          document.fonts.load('italic 400 1rem Newsreader'),
          document.fonts.ready,
        ]).catch(() => undefined),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]);
      await Promise.race([engine.firstPhotosReady(), new Promise((resolve) => setTimeout(resolve, 1500))]);
      if (!alive) return;
      engine.begin();
      if (calm) {
        veil.style.display = 'none';
        engine.replay();
      } else {
        const lines = findAll(root, '.hero-copy h1 i');
        const support = findAll(root, '.sub, .act');
        const [left, right] = findAll(veil, 'i');
        context.add(() => {
          gsap.set(lines, { yPercent: 115 });
          gsap.set(support, { opacity: 0, y: 18 });
          gsap
            .timeline({ onStart: engine.replay })
            .to(find(veil, 'b'), { opacity: 0, duration: 0.25 })
            .to(left, { yPercent: -101, duration: 0.85, ease: 'power3.inOut' }, 0.1)
            .to(right, { yPercent: 101, duration: 0.85, ease: 'power3.inOut' }, 0.1)
            .to(lines, { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power3.out' }, 0.55)
            .to(support, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.95)
            .set(veil, { display: 'none' });
        });
      }
      ScrollTrigger.refresh();
    };
    void open();

    return () => {
      alive = false;
      context.revert();
      engine.destroy();
      engineRef.current = null;
    };
  }, [calm]);

  useLayoutEffect(() => {
    engineRef.current?.setWho(who);
  }, [who, calm]);

  return (
    <section className="stagewrap" id="stage" data-wall aria-label="One person, before and after" ref={rootRef}>
      <div className="veil" aria-hidden="true" ref={veilRef}>
        <i />
        <i />
        <b>Aatheia</b>
      </div>
      <div className="stage">
        <PersonPanel who="him" />
        <PersonPanel who="her" />
        <div className="shade a" />
        <div className="shade b" />
        <div className="wire" aria-hidden="true">
          <i />
          <i />
          <b />
        </div>
        <div className="hero-copy">
          <h1>
            <span>
              <i>Same person.</i>
            </span>{' '}
            <span>
              <i>Different impression.</i>
            </span>
          </h1>
          <p className="sub">
            A style guide made from your own photos. It tells you which haircut to ask for, which colours to wear and
            how your clothes should fit.
          </p>
          <div className="act">
            <StartButton placement="hero" light />
            <small>
              <b style={{ fontWeight: 600 }}>{PRICE.label}</b>, one payment
            </small>
          </div>
        </div>
        <div className="hfoot">
          <span>Illustrative styling</span>
          <button type="button" onClick={() => engineRef.current?.replay()}>
            Watch again
          </button>
        </div>
        <div className="sheet" />
        <div className="card">
          {story.cards.map((page, i) => (
            <div key={`${who}-${page}`} className="pg" style={{ zIndex: 9 - i }}>
              <GuidePageImage book={story.book} page={page} />
            </div>
          ))}
        </div>
        <div className="say" aria-live="polite">
          {story.steps.map((step, i) => (
            <div key={`${who}-${i}`} className={i < lastStep ? 'has' : undefined}>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
              {i === lastStep && <StartButton placement="story" light />}
            </div>
          ))}
        </div>
        <div className="cap">
          {story.steps.map(({ quote }, i) => (
            <div key={`${who}-${i}`}>
              {quote && (
                <>
                  <b>{quote.title}</b>
                  {quote.text}
                  <small>Page {quote.page} of a sample guide</small>
                </>
              )}
            </div>
          ))}
        </div>
        <ol className="steps">
          {story.steps.map((step, i) => (
            <li key={`${who}-${i}`}>
              <button type="button" onClick={() => engineRef.current?.goToStep(i)}>
                {step.step}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
