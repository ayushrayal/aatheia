import { ScrollTrigger, gsap } from '../motion';
import { find, findAll, isWide, pageTop, put } from './dom';
import { clamp, ease, mix } from './math';

/*
 * Phones and tablets: scrolling the page turns the sample guide, one page at
 * a time. The page's own scroll is never held or moved; the guide only
 * follows it.
 */

export interface ReaderEngine {
  /** Call after React has rendered the pages of a guide. */
  setPages: () => void;
  /** Scroll so that this page is on top. */
  goTo: (index: number) => void;
  current: () => number;
  destroy: () => void;
}

export function createReaderEngine(
  root: HTMLElement,
  { calm, scrollTo, onPage }: { calm: boolean; scrollTo: (y: number) => void; onPage: (index: number) => void }
): ReaderEngine {
  const frame = find(root, '.rd');
  const bar = find(root, '.rdb b');
  let pages: HTMLElement[] = [];
  let shades: HTMLElement[] = [];
  let shown = 0;
  let velocity = 0;
  let current = -1;
  /** Images load once the reader is a couple of screens away. */
  let near = false;
  let movedAt = 0;
  let fingers = 0;

  const last = () => pages.length - 1;

  function load(page: HTMLElement) {
    const img = find<HTMLImageElement>(page, 'img');
    if (!img.dataset.src) return;
    img.src = img.dataset.src;
    delete img.dataset.src;
    img.decode().catch(() => undefined);
  }

  function draw() {
    if (isWide() || !pages.length) return;
    const now = Math.round(shown);
    pages.forEach((page, i) => {
      const d = shown - i;
      const on = d < 0.985 && d > -3.4;
      put(page, 'visibility', on ? 'visible' : 'hidden');
      page.classList.toggle('nr', Math.abs(d) < 2);
      if (i <= now + 4 && near) load(page);
      if (!on) return;
      const turn = 0.5 - 0.5 * Math.cos(Math.PI * clamp((d - 0.03) / 0.94));
      const under = Math.min(3, Math.max(0, -d));
      put(
        page,
        'transform',
        d > 0
          ? `rotateY(${(-114 * turn).toFixed(2)}deg)`
          : `translate3d(${(under * 5).toFixed(2)}px,${(under * 5).toFixed(2)}px,0)`
      );
      put(page, 'opacity', d > 0 ? 1 - clamp((turn - 0.66) / 0.3) : 1 - clamp(under - 2.4));
      put(shades[i], 'opacity', d > 0 ? (turn * 0.2).toFixed(3) : (Math.min(1, under) * 0.1).toFixed(3));
      put(page, 'pointerEvents', i === now ? 'auto' : 'none');
    });
    bar.style.transform = `scaleX(${shown / last()})`;
    if (now !== current) {
      current = now;
      onPage(now);
    }
  }

  const tick = (_time: number, delta: number) => {
    if (isWide() || !pages.length) return;
    const box = root.getBoundingClientRect();
    if (!near && box.top < window.innerHeight * 2.5) {
      near = true;
      draw();
    }
    if (box.top > window.innerHeight || box.bottom < 0) return;
    const raw = clamp(-box.top / Math.max(1, box.height - frame.offsetHeight)) * last();
    const base = Math.floor(raw);
    // Only once the finger is off and the page is still does a half-turned
    // page fall to its nearest side.
    const resting = !fingers && performance.now() - movedAt > 170;
    const to = resting || calm ? Math.round(raw) : base + mix(raw - base, ease(raw - base), 0.55);
    if (calm) {
      if (shown !== to) {
        shown = to;
        draw();
      }
      return;
    }
    if (Math.abs(to - shown) < 0.0006 && Math.abs(velocity) < 0.004) {
      if (shown !== to) {
        shown = to;
        velocity = 0;
        draw();
      }
      return;
    }
    // A critically damped spring: starts soft, ends soft, never overshoots.
    const h = Math.min(delta, 50) / 1000;
    const w = resting ? 9 : 17;
    const x = shown - to;
    const k = Math.exp(-w * h);
    const q = (velocity + w * x) * h;
    velocity = (velocity - w * q) * k;
    shown = to + (x + q) * k;
    draw();
  };

  const goTo = (index: number) =>
    scrollTo(pageTop(root) + (clamp(index, 0, last()) / last()) * (root.offsetHeight - frame.offsetHeight));

  const events = new AbortController();
  const passive = { passive: true, signal: events.signal };
  window.addEventListener('scroll', () => void (movedAt = performance.now()), passive);
  for (const name of ['touchstart', 'touchend', 'touchcancel'] as const) {
    window.addEventListener(
      name,
      (e) => {
        fingers = e.touches.length;
        movedAt = performance.now();
      },
      passive
    );
  }

  // A sideways swipe also turns one page.
  const deck = find(root, '.deck');
  let startX = 0;
  let startY = 0;
  let swipe = 0;
  deck.addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    passive
  );
  deck.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        const to = current + (dx < 0 ? 1 : -1);
        swipe = window.setTimeout(() => goTo(to), 40);
      }
    },
    passive
  );

  gsap.ticker.add(tick);
  // A window resized from desktop to tablet width needs its first drawing.
  ScrollTrigger.addEventListener('refresh', draw);

  return {
    setPages() {
      pages = findAll(root, '.dk figure');
      shades = findAll(root, '.dk s');
      shown = 0;
      velocity = 0;
      current = -1;
      draw();
    },
    goTo,
    current: () => current,
    destroy() {
      window.clearTimeout(swipe);
      events.abort();
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener('refresh', draw);
    },
  };
}
