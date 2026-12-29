import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CUSTOMER_REVIEWS, REVIEWS_DISCLAIMER } from '../data/reviews';
import type { CustomerReview } from '../types';
import { prefersReducedMotion } from '../lib/motion';

const MOBILE_QUERY = '(max-width: 760px)';
/** Marquee speed on phones, in pixels per second. */
const SPEED = 28;
/** After a drag, the loop waits this long before moving again. */
const RESUME_AFTER = 1800;

function ReviewCard({ review, hidden = false }: { review: CustomerReview; hidden?: boolean }) {
  return (
    <article className="rc" aria-hidden={hidden || undefined}>
      <div className="rc__photo">
        <img loading="lazy" src={review.imageSrc} alt={hidden ? '' : review.imageAlt} draggable={false} />
      </div>
      <div className="rc__copy">
        <div className="rc__stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {'★'.repeat(review.rating)}
        </div>
        <blockquote>{review.quote}</blockquote>
        <b>{review.name}</b>
      </div>
    </article>
  );
}

function useIsMobile() {
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const on = () => setMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return mobile;
}

/**
 * Phones: a continuous, seamless loop (two copies of the list; when the first
 * copy has fully passed, the position wraps by exactly one copy's width, so
 * there is never a jump). Touch and drag take over; the loop resumes shortly
 * after release. Pauses off-screen and in background tabs.
 */
function ReviewMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const pausedUntil = useRef(0);
  const dragging = useRef<{ id: number; startX: number; startY: number; origin: number; horizontal: boolean | null } | null>(null);
  const visible = useRef(true);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport || reduced) return;

    const half = () => track.scrollWidth / 2;
    const wrap = () => {
      const h = half();
      if (!h) return;
      while (x.current <= -h) x.current += h;
      while (x.current > 0) x.current -= h;
    };
    const paint = () => {
      track.style.transform = `translate3d(${x.current}px,0,0)`;
    };

    let last = performance.now();
    let frame = 0;
    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (visible.current && !dragging.current && now > pausedUntil.current && !document.hidden) {
        x.current -= (SPEED * dt) / 1000;
        wrap();
        paint();
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([entry]) => (visible.current = entry.isIntersecting));
    io.observe(viewport);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [reduced]);

  // Drag to move (horizontal intent only, so vertical page scrolling is untouched).
  const onPointerDown = (e: React.PointerEvent) => {
    if (reduced) return;
    dragging.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, origin: x.current, horizontal: null };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragging.current;
    const track = trackRef.current;
    if (!d || d.id !== e.pointerId || !track) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (d.horizontal === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      d.horizontal = Math.abs(dx) > Math.abs(dy);
      if (!d.horizontal) {
        dragging.current = null;
        pausedUntil.current = performance.now() + RESUME_AFTER;
        return;
      }
    }
    const h = track.scrollWidth / 2;
    let nx = d.origin + dx;
    while (nx <= -h) nx += h;
    while (nx > 0) nx -= h;
    x.current = nx;
    track.style.transform = `translate3d(${nx}px,0,0)`;
  };
  const onPointerUp = () => {
    dragging.current = null;
    pausedUntil.current = performance.now() + RESUME_AFTER;
  };

  return (
    <div
      ref={viewportRef}
      className={`rv-marquee${reduced ? ' is-static' : ''}`}
      role="region"
      aria-label="Customer reviews"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div ref={trackRef} className="rv-marquee__track">
        {CUSTOMER_REVIEWS.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
        {!reduced &&
          CUSTOMER_REVIEWS.map((r) => <ReviewCard key={`${r.id}-copy`} review={r} hidden />)}
      </div>
    </div>
  );
}

/** Tablet and desktop: an editorial row the visitor moves through. */
function ReviewRow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setAtStart(t.scrollLeft < 8);
    setAtEnd(t.scrollLeft + t.clientWidth > t.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    update();
    t.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      t.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const move = (dir: 1 | -1) => {
    const t = trackRef.current;
    const card = t?.querySelector<HTMLElement>('.rc');
    if (!t || !card) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    t.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <div className="rv-row" role="region" aria-label="Customer reviews">
      <div ref={trackRef} className="rv-row__track" tabIndex={0}>
        {CUSTOMER_REVIEWS.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
      <div className="rv-row__nav">
        <button type="button" className="btn-icon" aria-label="Previous reviews" disabled={atStart} onClick={() => move(-1)}>
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <button type="button" className="btn-icon" aria-label="Next reviews" disabled={atEnd} onClick={() => move(1)}>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const mobile = useIsMobile();
  // The note's second sentence was an internal publishing instruction; only
  // the factual first sentence is shown on the page.
  const note = REVIEWS_DISCLAIMER.split('. ')[0].replace(/\.?$/, '.');

  return (
    <section className="reviews" id="reviews">
      <div className="w reviews__head">
        <div>
          <div className="eb">Customer stories</div>
          <h2 className="h h2 rv">
            In their <em>words.</em>
          </h2>
        </div>
      </div>
      <div className={mobile ? 'reviews__body' : 'w reviews__body'}>
        {mobile ? <ReviewMarquee /> : <ReviewRow />}
      </div>
      <div className="w">
        <p className="reviews__note">{note}</p>
      </div>
    </section>
  );
}
