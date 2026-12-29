import { useEffect, useRef } from 'react';
import { INFO_BAR_ITEMS } from '../data/navigation';
import { prefersReducedMotion } from '../lib/motion';

/** Pixels per second for the mobile auto-scroll. */
const SPEED = 22;
/** How long to wait after the visitor stops interacting before resuming. */
const RESUME_AFTER = 2500;

/**
 * Benefits strip.
 * Desktop: one compact row. Mobile/tablet: a single row that scrolls slowly
 * and seamlessly on its own, can be swiped, and pauses while touched.
 */
export function InfoBar() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const mq = window.matchMedia('(max-width: 1023px)');
    let raf = 0;
    let last = 0;
    let pos = 0;
    let paused = false;
    let resumeTimer = 0;

    const loop = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      if (!paused && mq.matches && !prefersReducedMotion()) {
        const half = track.scrollWidth / 2;
        pos += (SPEED * dt) / 1000;
        if (pos >= half) pos -= half;
        track.scrollLeft = pos;
      }
      raf = requestAnimationFrame(loop);
    };

    const pause = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
    };
    const scheduleResume = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        // Continue from wherever the visitor left it, wrapped into the first copy.
        const half = track.scrollWidth / 2;
        pos = half ? track.scrollLeft % half : 0;
        track.scrollLeft = pos;
        paused = false;
      }, RESUME_AFTER);
    };
    const onScroll = () => {
      if (!paused) return;
      // Manual swipes past either end wrap seamlessly.
      const half = track.scrollWidth / 2;
      if (track.scrollLeft >= half) track.scrollLeft -= half;
      else if (track.scrollLeft <= 0) track.scrollLeft += half;
    };

    track.addEventListener('pointerdown', pause);
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('wheel', pause, { passive: true });
    track.addEventListener('focusin', pause);
    track.addEventListener('pointerup', scheduleResume);
    track.addEventListener('touchend', scheduleResume);
    track.addEventListener('pointerleave', scheduleResume);
    track.addEventListener('focusout', scheduleResume);
    track.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resumeTimer);
      track.removeEventListener('pointerdown', pause);
      track.removeEventListener('touchstart', pause);
      track.removeEventListener('wheel', pause);
      track.removeEventListener('focusin', pause);
      track.removeEventListener('pointerup', scheduleResume);
      track.removeEventListener('touchend', scheduleResume);
      track.removeEventListener('pointerleave', scheduleResume);
      track.removeEventListener('focusout', scheduleResume);
      track.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="info">
      <div className="info-track" ref={trackRef}>
        {[0, 1].map((copy) =>
          INFO_BAR_ITEMS.map((item) => (
            <div
              key={`${copy}-${item.title}`}
              className="info-item"
              aria-hidden={copy === 1 ? true : undefined}
            >
              <b>{item.title}</b>
              {item.subtitle}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
