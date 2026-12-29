import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import { MIRA_SAMPLE_PAGES } from '../data/sampleGuide';
import { gsap, prefersReducedMotion } from '../lib/motion';

const TOTAL = MIRA_SAMPLE_PAGES.length;
const pad = (n: number) => String(n).padStart(2, '0');
const thumbSrc = (src: string) => src.replace('/sample/', '/sample/thumbs/').replace(/\.jpg$/, '.webp');

/** "HAIR / DIRECTION 1" → "Hair · Direction 1" (sample/brand suffixes dropped). */
function chapterLabel(title: string, index: number): string {
  if (index === 0) return 'Mira’s Style Reading';
  return title
    .split(' / ')
    .filter((part) => !/SAMPLE$/.test(part))
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(' · ');
}

/** Horizontal swipe on a surface, without blocking vertical page scrolling. */
function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  return {
    onPointerDown: (e: ReactPointerEvent) => {
      if (e.pointerType === 'mouse') return;
      start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    },
    onPointerUp: (e: ReactPointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s || s.id !== e.pointerId) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) (dx < 0 ? onNext : onPrev)();
    },
    onPointerCancel: () => (start.current = null),
  };
}

function Lightbox({
  index,
  onClose,
  onGo,
}: {
  index: number;
  onClose: () => void;
  onGo: (i: number) => void;
}) {
  const page = MIRA_SAMPLE_PAGES[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipe = useSwipe(() => onGo(index - 1), () => onGo(index + 1));

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onGo(index - 1);
      else if (e.key === 'ArrowRight') onGo(index + 1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      prevFocus?.focus?.();
    };
  }, [index, onClose, onGo]);

  return (
    <div
      className="sg-lb"
      role="dialog"
      aria-modal="true"
      aria-label={`Sample guide, page ${index + 1} of ${TOTAL}`}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sg-lb__bar">
        <span className="sg-lb__count">
          {pad(index + 1)} <i>/</i> {pad(TOTAL)}
        </span>
        <button ref={closeRef} type="button" className="btn-icon" aria-label="Close full view" onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="sg-lb__stage" {...swipe}>
        <img src={page.src} alt={page.alt} />
      </div>
      <div className="sg-lb__nav">
        <button type="button" className="btn-icon" aria-label="Previous page" disabled={index === 0} onClick={() => onGo(index - 1)}>
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className="btn-icon" aria-label="Next page" disabled={index === TOTAL - 1} onClick={() => onGo(index + 1)}>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function SampleGuideSection() {
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const dir = useRef(1);
  const imgRef = useRef<HTMLImageElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const page = MIRA_SAMPLE_PAGES[index];

  const go = useCallback((next: number) => {
    setIndex((cur) => {
      const n = Math.max(0, Math.min(TOTAL - 1, next));
      dir.current = n >= cur ? 1 : -1;
      return n;
    });
  }, []);

  // Page turn: the new page slides in from the side it came from.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const img = imgRef.current;
    if (!img || prefersReducedMotion()) return;
    gsap.fromTo(
      img,
      { opacity: 0, x: 28 * dir.current, rotateY: -6 * dir.current },
      { opacity: 1, x: 0, rotateY: 0, duration: 0.55, ease: 'power3.out', overwrite: true }
    );
  }, [index]);

  // Preload neighbours for instant turns.
  useEffect(() => {
    [index - 1, index + 1, index + 2].forEach((i) => {
      if (i >= 0 && i < TOTAL) new Image().src = MIRA_SAMPLE_PAGES[i].src;
    });
  }, [index]);

  // Keep the active thumbnail in view (scrolls the strip only, never the page).
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.clientWidth / 2 + thumb.offsetWidth / 2;
    strip.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [index]);

  const swipe = useSwipe(() => go(index - 1), () => go(index + 1));

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    }
  };

  const progress = ((index + 1) / TOTAL) * 100;

  return (
    <section className="sg bt" id="sample">
      <div className="w sg__grid">
        <header className="sg__head">
          <div className="eb">The guide · {TOTAL}-page sample</div>
          <h2 className="h h2 rv">
            A guide worth <em>keeping.</em>
          </h2>
          <p className="sg__intro">
            Turn through Mira’s complete sample guide, one original PDF page at a time.
          </p>
        </header>

        <div className="sg__reader" role="region" aria-roledescription="document viewer" aria-label="Sample guide" onKeyDown={onKeyDown}>
          <div className="sg__stage" {...swipe}>
            <div className="sg__book">
              <img ref={imgRef} key={page.src} src={page.src} alt={page.alt} draggable={false} />
              <button type="button" className="sg__hit sg__hit--prev" aria-label="Previous page" tabIndex={-1} disabled={index === 0} onClick={() => go(index - 1)} />
              <button type="button" className="sg__hit sg__hit--next" aria-label="Next page" tabIndex={-1} disabled={index === TOTAL - 1} onClick={() => go(index + 1)} />
              <button type="button" className="sg__zoom" aria-label="View page full screen" onClick={() => setFull(true)}>
                <Maximize2 size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="sg__controls">
            <button type="button" className="btn-icon" aria-label="Previous page" disabled={index === 0} onClick={() => go(index - 1)}>
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <div className="sg__meter">
              <span className="sg__count" aria-live="polite">
                <b>{pad(index + 1)}</b> / {pad(TOTAL)}
              </span>
              <span className="sg__bar" aria-hidden="true">
                <i style={{ width: `${progress}%` }} />
              </span>
            </div>
            <button type="button" className="btn-icon" aria-label="Next page" disabled={index === TOTAL - 1} onClick={() => go(index + 1)}>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="sg__strip" ref={stripRef} aria-label="All pages">
            {MIRA_SAMPLE_PAGES.map((p, i) => (
              <button
                key={p.src}
                type="button"
                className={`sg__thumb${i === index ? ' is-on' : ''}`}
                aria-label={`Go to page ${i + 1}`}
                aria-current={i === index ? 'page' : undefined}
                onClick={() => go(i)}
              >
                <img src={thumbSrc(p.src)} alt="" loading="lazy" draggable={false} />
              </button>
            ))}
          </div>
        </div>

        <aside className="sg__side">
          <div className="eb">Fictional sample · Womenswear</div>
          <p className="sg__chapter" aria-live="polite">
            {chapterLabel(page.title, index)}
          </p>
          <p className="sg__note">
            An illustrative, fictional sample guide, not a real customer report or a promised
            result.
          </p>
          <button type="button" className="btn btn--outline sg__open" onClick={() => setFull(true)}>
            <Maximize2 size={15} aria-hidden="true" /> View full page
          </button>
        </aside>
      </div>

      {full && <Lightbox index={index} onClose={() => setFull(false)} onGo={go} />}
    </section>
  );
}
