import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { prefersReducedMotion } from '../lib/motion';

export interface CarouselSlide {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  /** 'contain' for product shots on white. */
  fit?: 'cover' | 'contain';
}

/** A non-photo slide (e.g. a colour palette or an editorial card). */
export interface CarouselItem {
  key: string;
  caption?: string;
  content: ReactNode;
}

interface StyleCarouselProps {
  label: string;
  slides?: CarouselSlide[];
  items?: CarouselItem[];
  /** CSS aspect-ratio of each photo card, e.g. "2 / 3". */
  ratio?: string;
  /** Card width as a share of the track, e.g. "56%". "100%" shows exactly one card. */
  width?: string;
  /** Extra class for variants. */
  className?: string;
}

/**
 * One card shown prominently at a time. Native scroll-snap gives smooth touch
 * swiping; dots and (desktop) arrows move between cards.
 */
export function StyleCarousel({
  label,
  slides: photoSlides,
  items,
  ratio = '4 / 5',
  width = '60%',
  className = '',
}: StyleCarouselProps) {
  const slides: Array<{ key: string; caption?: string; node: ReactNode }> = items
    ? items.map((it) => ({ key: it.key, caption: it.caption, node: it.content }))
    : (photoSlides ?? []).map((s, i) => ({
        key: `${s.src}-${i}`,
        caption: s.caption,
        node: (
          <img
            src={s.src}
            alt={s.alt}
            loading="lazy"
            draggable={false}
            className={s.fit === 'contain' ? 'is-contain' : undefined}
            style={s.objectPosition ? { objectPosition: s.objectPosition } : undefined}
          />
        ),
      }));

  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const step = useCallback(() => {
    const kids = trackRef.current?.children;
    if (!kids || kids.length < 2) return 1;
    return (kids[1] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft;
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const i = Math.max(0, Math.min(slides.length - 1, index));
      track.scrollTo({ left: i * step(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [slides.length, step]
  );

  // Track the visible slide.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(Math.round(track.scrollLeft / step())));
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
    };
  }, [step]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  const style = { '--sc-w': width, '--sc-ratio': ratio } as CSSProperties;

  return (
    <div
      className={`sc ${className}`.trim()}
      style={style}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        className="sc__track"
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-live="polite"
      >
        {slides.map((slide, i) => (
          <figure
            key={slide.key}
            className={`sc__slide${i === active ? ' is-active' : ''}${items ? ' sc__slide--custom' : ''}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}${slide.caption ? `: ${slide.caption}` : ''}`}
          >
            {slide.node}
            {slide.caption && <figcaption>{slide.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <div className="sc__nav">
        <button
          type="button"
          className="btn-icon sc__arrow"
          aria-label="Previous"
          disabled={active === 0}
          onClick={() => {
            goTo(active - 1);
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <div className="sc__dots">
          {slides.map((slide, i) => (
            <button
              key={`dot-${slide.key}`}
              type="button"
              className={`sc__dot${i === active ? ' is-on' : ''}`}
              aria-label={`Show ${slide.caption ?? `item ${i + 1}`}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => {
                    goTo(i);
              }}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn-icon sc__arrow"
          aria-label="Next"
          disabled={active === slides.length - 1}
          onClick={() => {
            goTo(active + 1);
          }}
        >
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
