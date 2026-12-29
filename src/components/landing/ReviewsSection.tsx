import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { REVIEWS } from '../../data/landing/reviews';
import { createReviewsEngine } from '../../lib/landing/reviewsEngine';
import type { ReviewsEngine } from '../../lib/landing/reviewsEngine';
import { useLanding } from './LandingContext';
import { RevealHeading } from './shared';

/** The middle copy is the real list; the outer two make the row endless. */
const COPIES = [0, 1, 2];

export function ReviewsSection() {
  const { calm, isCovered } = useLanding();
  const rootRef = useRef<HTMLElement>(null);
  const engineRef = useRef<ReviewsEngine | null>(null);
  const covered = useRef(isCovered);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(calm);

  useLayoutEffect(() => {
    if (!rootRef.current) return;
    const engine = createReviewsEngine(rootRef.current, REVIEWS.length, {
      calm,
      isBlocked: () => covered.current,
      onCurrent: setCurrent,
    });
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [calm]);

  useEffect(() => {
    covered.current = isCovered;
    engineRef.current?.sync();
  }, [isCovered]);

  useEffect(() => {
    engineRef.current?.setPaused(isPaused);
  }, [isPaused]);

  return (
    <section className={isPaused ? 'words off' : 'words'} id="reviews" aria-labelledby="rh" ref={rootRef}>
      <div className="wrap">
        <div className="rhead">
          <div>
            <RevealHeading className="rv" id="rh">
              Customer reviews
            </RevealHeading>
            <p className="lede">In their words, from people who bought the guide.</p>
          </div>
        </div>
        <div
          className="rview"
          role="group"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          tabIndex={0}
          onKeyDown={(e) => {
            const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (!by) return;
            e.preventDefault();
            engineRef.current?.move(by);
          }}
        >
          <div className="rlist">
            {COPIES.flatMap((copy) =>
              REVIEWS.map((review, i) => (
                <figure
                  key={`${copy}-${review.name}`}
                  className="rcard"
                  {...(copy === 1
                    ? { 'aria-label': `${i + 1} of ${REVIEWS.length}` }
                    : { 'aria-hidden': true })}
                >
                  <blockquote>{review.quote}</blockquote>
                  <figcaption>
                    <i aria-hidden="true">{review.name[0]}</i>
                    <span>
                      <b>{review.name}</b>
                      <small>Aatheia customer</small>
                    </span>
                  </figcaption>
                </figure>
              ))
            )}
          </div>
        </div>
        <div className="rfoot">
          <span>
            {current + 1} of {REVIEWS.length}
          </span>
          <i aria-hidden="true" hidden={calm}>
            <b />
          </i>
        </div>
        <div className="rctl">
          <button type="button" aria-label="Previous review" onClick={() => engineRef.current?.move(-1)}>
            <svg viewBox="0 0 20 20">
              <path d="M12.5 4 6.5 10l6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={isPaused ? 'Start rotation' : 'Pause rotation'}
            hidden={calm}
            onClick={() => setIsPaused((paused) => !paused)}
          >
            <svg className="ps" viewBox="0 0 20 20">
              <path d="M7 5v10M13 5v10" />
            </svg>
            <svg className="pl" viewBox="0 0 20 20">
              <path d="M7 4.5v11l8.5-5.5z" />
            </svg>
          </button>
          <button type="button" aria-label="Next review" onClick={() => engineRef.current?.move(1)}>
            <svg viewBox="0 0 20 20">
              <path d="m7.5 4 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
