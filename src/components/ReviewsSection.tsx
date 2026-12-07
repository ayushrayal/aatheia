import { useCallback, useEffect, useRef } from 'react';
import { CUSTOMER_REVIEWS, REVIEWS_DISCLAIMER } from '../data/reviews';

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const resettingRef = useRef(false);
  const isPausedRef = useRef(false);

  const count = CUSTOMER_REVIEWS.length;

  const getCardStep = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const card = track.querySelector<HTMLElement>('.review-card');
    if (!card) return 0;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const advance = useCallback(() => {
    const track = trackRef.current;
    if (!track || document.hidden || resettingRef.current || isPausedRef.current) return;
    const step = getCardStep();
    if (!step) return;

    indexRef.current += 1;
    track.scrollTo({ left: indexRef.current * step, behavior: 'smooth' });

    if (indexRef.current >= count) {
      resettingRef.current = true;
      window.setTimeout(() => {
        if (!trackRef.current) return;
        const prevBehavior = trackRef.current.style.scrollBehavior;
        trackRef.current.style.scrollBehavior = 'auto';
        trackRef.current.scrollLeft = 0;
        trackRef.current.style.scrollBehavior = prevBehavior;
        indexRef.current = 0;
        resettingRef.current = false;
      }, 850);
    }
  }, [count, getCardStep]);

  const start = useCallback(() => {
    if (timerRef.current === null && !isPausedRef.current) {
      timerRef.current = window.setInterval(advance, 5000);
    }
  }, [advance]);

  useEffect(() => {
    start();

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else if (!isPausedRef.current) {
        start();
      }
    };

    const handleResize = () => {
      const track = trackRef.current;
      const step = getCardStep();
      if (track && step) {
        track.scrollLeft = indexRef.current * step;
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('resize', handleResize);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
    };
  }, [getCardStep, start, stop]);

  const handlePause = () => {
    isPausedRef.current = true;
    stop();
  };

  const handleResume = () => {
    isPausedRef.current = false;
    start();
  };

  const firstClone = CUSTOMER_REVIEWS[0];

  return (
    <section className="review-section" id="reviews">
      <div className="w">
        <div className="eb">Customer stories</div>
        <h2 className="h h2 rv">
          In their <em>words.</em>
        </h2>

        <div
          ref={trackRef}
          aria-label="Customer reviews, automatically scrolling"
          className="review-track"
          onPointerEnter={handlePause}
          onPointerLeave={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
          onFocusCapture={handlePause}
          onBlurCapture={handleResume}
        >
          {CUSTOMER_REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <img loading="lazy" src={review.imageSrc} alt={review.imageAlt} />
              <div className="review-copy">
                <div aria-label={`${review.rating} out of 5 stars`} className="stars">
                  ★★★★★
                </div>
                <blockquote>{review.quote}</blockquote>
                <b>{review.name}</b>
              </div>
            </article>
          ))}

          {/* Cloned first card enables seamless continuous loop */}
          <article aria-hidden="true" className="review-card">
            <img loading="lazy" src={firstClone.imageSrc} alt="" />
            <div className="review-copy">
              <div className="stars">★★★★★</div>
              <blockquote>{firstClone.quote}</blockquote>
              <b>{firstClone.name}</b>
            </div>
          </article>
        </div>

        <p className="review-note">{REVIEWS_DISCLAIMER}</p>
      </div>
    </section>
  );
}
