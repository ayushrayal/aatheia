import { gsap } from '../motion';
import { find, findAll, isWide } from './dom';

/*
 * Phones and tablets: the example photos drift past in an endless row. The
 * row holds two copies of the photos; after one full copy it starts again
 * unseen. A finger can drag it, and it drifts on once let go.
 */
const PIXELS_PER_SECOND = 34;
const REST_AFTER_DRAG = 1200;

export interface MarqueeEngine {
  destroy: () => void;
}

export function createMarqueeEngine(viewport: HTMLElement, isBlocked: () => boolean): MarqueeEngine {
  const row = find(viewport, '.shots');
  let x = 0;
  let glide = 0;
  let visible = false;
  let restUntil = 0;
  let drag: { startX: number; from: number; lastX: number; lastT: number; on: boolean } | null = null;

  /** Width of one copy, including the gap that follows it. */
  const loop = () => {
    const items = findAll(row, 'figure');
    return items[items.length / 2].offsetLeft - items[0].offsetLeft;
  };
  const place = (value: number) => {
    const width = loop();
    if (width <= 0) return;
    x = -((((-value) % width) + width) % width);
    row.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
  };

  const tick = (_time: number, delta: number) => {
    if (isWide()) {
      if (row.style.transform) row.style.transform = '';
      return;
    }
    if (!visible || drag?.on || isBlocked()) return;
    const seconds = Math.min(delta, 50) / 1000;
    if (Math.abs(glide) > 4) {
      place(x + glide * seconds);
      glide *= Math.exp(-seconds * 4);
      return;
    }
    if (performance.now() > restUntil) place(x - PIXELS_PER_SECOND * seconds);
  };

  const events = new AbortController();
  const { signal } = events;
  viewport.addEventListener(
    'pointerdown',
    (e) => {
      if (isWide() || e.button) return;
      glide = 0;
      drag = { startX: e.clientX, from: x, lastX: e.clientX, lastT: performance.now(), on: false };
    },
    { signal }
  );
  viewport.addEventListener(
    'pointermove',
    (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.startX;
      if (!drag.on) {
        if (Math.abs(dx) < 7) return;
        drag.on = true;
        viewport.setPointerCapture(e.pointerId);
      }
      const now = performance.now();
      const speed = ((e.clientX - drag.lastX) / Math.max(1, now - drag.lastT)) * 1000;
      glide = glide * 0.6 + speed * 0.4;
      drag.lastX = e.clientX;
      drag.lastT = now;
      place(drag.from + dx);
    },
    { signal }
  );
  const release = () => {
    if (!drag) return;
    if (drag.on) {
      if (performance.now() - drag.lastT > 80) glide = 0;
      glide = Math.max(-1600, Math.min(1600, glide));
      restUntil = performance.now() + REST_AFTER_DRAG;
    }
    drag = null;
  };
  viewport.addEventListener('pointerup', release, { signal });
  viewport.addEventListener('pointercancel', release, { signal });

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  observer.observe(viewport);
  gsap.ticker.add(tick);

  return {
    destroy() {
      events.abort();
      observer.disconnect();
      gsap.ticker.remove(tick);
      row.style.transform = '';
    },
  };
}
