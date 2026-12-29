import { ScrollTrigger, gsap } from '../motion';
import { findAll, isWide } from './dom';

/*
 * Guide pages fanned out like a hand of cards. They spread as they scroll
 * into view; then, one after another, the page at the back is dealt onto the
 * front while the others move back a place. The fan itself never changes.
 */
const SECONDS_BETWEEN = 1.5;

interface Page {
  el: HTMLElement;
  /** Place in the fan: 0 at the back, up to the last one in front. */
  place: number;
  x: number;
  y: number;
  turn: number;
  scale: number;
  alpha: number;
}

export interface FanEngine {
  destroy: () => void;
}

export function createFanEngine(root: HTMLElement, calm: boolean, isBlocked: () => boolean): FanEngine {
  const pages: Page[] = findAll(root, 'img').map((el, place) => ({
    el,
    place,
    x: 0,
    y: 0,
    turn: 0,
    scale: 1,
    alpha: 1,
  }));
  const last = pages.length - 1;
  const middle = last / 2;
  const spread = { v: calm ? 1 : 0 };
  let order = [...pages];
  let visible = false;
  let deal: gsap.core.Timeline | null = null;

  const draw = () => {
    const width = isWide() ? 1 : 0.72;
    for (const p of pages) {
      const x = (p.place - middle) * 20 * spread.v * width + p.x;
      const y = (last - p.place) * 2 + p.y;
      const turn = (p.place - middle) * 9.5 * width * spread.v + p.turn;
      p.el.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${turn.toFixed(3)}deg) scale(${p.scale.toFixed(4)})`;
      p.el.style.opacity = p.alpha.toFixed(3);
    }
  };
  const stack = () => order.forEach((p, i) => (p.el.style.zIndex = String(i)));

  function dealNext() {
    const [back, ...others] = order;
    order = [...others, back];
    const size = back.el.offsetHeight;
    deal = gsap
      .timeline({ delay: SECONDS_BETWEEN, onUpdate: draw, onComplete: dealNext })
      // The back page slips away…
      .to(back, { alpha: 0, x: -24, duration: 0.3, ease: 'power2.in' })
      .add(() => {
        stack();
        Object.assign(back, { place: last, x: size * 0.1, y: -size * 0.36, turn: 9, scale: 1.05 });
      })
      // …and is laid on top, while the rest make room.
      .to(back, { alpha: 1, duration: 0.14, ease: 'none' }, 0.32)
      .to(back, { x: 0, y: 0, turn: 0, scale: 1, duration: 0.85, ease: 'power3.out' }, 0.32);
    others.forEach((p, i) => deal?.to(p, { place: i, duration: 0.75, ease: 'power2.inOut' }, 0.24));
    sync();
  }
  const sync = () => {
    deal?.paused(!visible || document.hidden || isBlocked());
  };

  stack();
  draw();
  if (calm) return { destroy: () => undefined };

  const opening = gsap.to(spread, {
    v: 1,
    ease: 'none',
    onUpdate: draw,
    scrollTrigger: { trigger: root, start: 'top 85%', end: 'center 55%', scrub: 0.6, onRefresh: draw },
  });
  dealNext();
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      sync();
    },
    { threshold: 0.45 }
  );
  observer.observe(root);
  gsap.ticker.add(sync);
  ScrollTrigger.addEventListener('refresh', draw);

  return {
    destroy() {
      observer.disconnect();
      gsap.ticker.remove(sync);
      ScrollTrigger.removeEventListener('refresh', draw);
      deal?.kill();
      opening.scrollTrigger?.kill();
      opening.kill();
    },
  };
}
