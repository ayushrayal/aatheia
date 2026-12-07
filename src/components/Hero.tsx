import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_META_POINTS } from '../data/navigation';
import { gsap, prefersReducedMotion } from '../lib/motion';

/**
 * Hotspots are pinned to points on the photo itself (fractions of the source
 * image, 1400 × 788), not to the frame, so they stay on the right feature
 * however the photo is cropped on each screen size.
 */
const HERO_IMAGE = { width: 1400, height: 788, posX: 0.5, posY: 0.12 };
const HOTSPOTS = [
  { label: 'Hair', x: 0.47, y: 0.07 },
  { label: 'Eyewear', x: 0.492, y: 0.171 },
  { label: 'Colour', x: 0.54, y: 0.56 },
];

interface HeroProps {
  onOpenQuiz: () => void;
}

export function Hero({ onOpenQuiz }: HeroProps) {
  const accentRef = useRef<HTMLElement>(null);

  // "Your direction." — a soft left-to-right text reveal (no underline).
  useEffect(() => {
    const el = accentRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      el,
      { clipPath: 'inset(-15% 100% -25% 0%)', opacity: 0.4 },
      {
        clipPath: 'inset(-15% -6% -25% 0%)',
        opacity: 1,
        duration: 1.3,
        delay: 0.55,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
      }
    );
    return () => {
      tween.kill();
    };
  }, []);

  // Map each hotspot from image space to the rendered (object-fit: cover) box.
  const frameRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const place = () => {
      const img = frame.querySelector<HTMLImageElement>('img');
      if (!img) return;
      const w = img.clientWidth;
      const h = img.clientHeight;
      if (!w || !h) return;
      const { width: nw, height: nh, posX, posY } = HERO_IMAGE;
      const scale = Math.max(w / nw, h / nh);
      const offX = (w - nw * scale) * posX;
      const offY = (h - nh * scale) * posY;
      frame.querySelectorAll<HTMLElement>('.tg').forEach((tag, i) => {
        const spot = HOTSPOTS[i];
        tag.style.left = `${offX + spot.x * nw * scale}px`;
        tag.style.top = `${offY + spot.y * nh * scale}px`;
      });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(frame);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="hero">
      <div className="w">
        <div className="hero-copy">
          <div className="eb">Personal style guide · For him &amp; her</div>
          <h1 className="h h1">
            Your style.
            <br />
            Your features.
            <br />
            <em className="hero-accent" ref={accentRef}>
              Your direction.
            </em>
          </h1>
          <p className="lead">
            <span className="lead-full">
              A personalised style guide built around your face, proportions and everyday
              life. Hair, grooming, outfits, colours, accessories, skin and fragrance,
              together in one beautifully designed PDF.
            </span>
            <span className="lead-short">
              A personalised style guide built around your face, proportions and everyday
              life, in one beautifully designed PDF.
            </span>
          </p>
          <div className="acts">
            <button type="button" className="btn" onClick={onOpenQuiz}>
              Start your style quiz <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a className="btn btn--outline" href="#inside">
              Explore the guide
            </a>
          </div>
          <div className="mp">
            {HERO_META_POINTS.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>

        <div className="cl">
          <div className="cl__main" ref={frameRef}>
            <img
              alt="Man in a blue knit vest and white shirt"
              className="m"
              src="/assets/difference/him-style-direction.webp"
              fetchPriority="high"
            />
            {HOTSPOTS.map((spot) => (
              <span key={spot.label} className="tg">
                {spot.label}
              </span>
            ))}
          </div>
          <img
            alt="Woman with a textured cut and leather jacket"
            className="s"
            src="/assets/difference/her-style-direction.webp"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
