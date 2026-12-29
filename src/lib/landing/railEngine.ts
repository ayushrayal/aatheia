import { ScrollTrigger, gsap } from '../motion';
import { find, findAll, isWide, pageTop, put } from './dom';
import { clamp, damp } from './math';

/*
 * "What's inside". Desktop: scrolling down moves the panels sideways while
 * the section stays in view. Phones and tablets: a normal row of swipe cards.
 */

export interface RailEngine {
  /** Set the section height for the current panels. Call after they change. */
  resize: () => void;
  goTo: (index: number) => void;
  destroy: () => void;
}

export function createRailEngine(
  section: HTMLElement,
  { calm, scrollTo, onPanel }: { calm: boolean; scrollTo: (y: number) => void; onPanel: (index: number) => void }
): RailEngine {
  const rail = find(section, '.rail');
  /** How far the rail travels sideways; 0 on phones. */
  let span = 0;
  let top = 0;
  let x = 0;
  let panelLefts: number[] = [];
  let photos: Array<{ el: HTMLElement; left: number; width: number }> = [];

  const panels = () => findAll(rail, '[data-panel]');

  function resize() {
    if (!isWide()) {
      section.style.height = '';
      put(rail, 'transform', '');
      findAll(rail, '.bgp').forEach((el) => put(el, 'transform', ''));
      span = 0;
      return;
    }
    span = rail.scrollWidth - window.innerWidth;
    section.style.height = `${span + window.innerHeight}px`;
  }

  function draw() {
    if (!span) return;
    const dpr = window.devicePixelRatio;
    put(rail, 'transform', `translate3d(${-Math.round(x * dpr) / dpr}px,0,0)`);
    const middle = x + window.innerWidth * 0.5;
    let index = 0;
    panelLefts.forEach((left, i) => {
      if (left < middle) index = i;
    });
    onPanel(index);
    photos.forEach(({ el, left, width }) => {
      if (left > x + window.innerWidth || left + width < x) return;
      const k = clamp((left + width - x) / (window.innerWidth + width));
      put(el, 'transform', `scale(1.12) translate3d(${((k - 0.5) * 7).toFixed(3)}%,0,0)`);
    });
  }

  const tick = (_time: number, delta: number) => {
    if (!span) return;
    const to = clamp(window.scrollY - top, 0, span);
    if (Math.abs(to - x) <= 0.05) return;
    x = calm ? to : damp(x, to, Math.min(delta, 50), 60);
    if (Math.abs(to - x) < 0.3) x = to;
    draw();
  };

  const onRefresh = () => {
    top = pageTop(section);
    panelLefts = panels().map((p) => p.offsetLeft);
    photos = findAll(rail, '.bgp').map((el) => {
      const panel = el.closest<HTMLElement>('.pn');
      return { el, left: panel?.offsetLeft ?? 0, width: panel?.offsetWidth ?? 0 };
    });
    if (span) {
      x = clamp(window.scrollY - top, 0, span);
      draw();
    }
  };

  const events = new AbortController();
  rail.addEventListener(
    'scroll',
    () => {
      if (span) {
        rail.scrollLeft = 0;
        return;
      }
      const middle = rail.scrollLeft + rail.clientWidth / 2;
      let index = 0;
      panels().forEach((p, i) => {
        if (p.offsetLeft - rail.offsetLeft < middle) index = i;
      });
      onPanel(index);
    },
    { passive: true, signal: events.signal }
  );
  // Keyboard: bring the panel that holds the focused control into view.
  rail.addEventListener(
    'focusin',
    (e) => {
      const target = e.target as HTMLElement;
      if (!span || !target.matches(':focus-visible')) return;
      const panel = target.closest<HTMLElement>('.pn');
      const box = target.getBoundingClientRect();
      if (panel && (box.left < 0 || box.right > window.innerWidth)) {
        window.scrollTo(0, pageTop(section) + clamp(panel.offsetLeft, 0, span));
      }
    },
    { signal: events.signal }
  );

  gsap.ticker.add(tick);
  ScrollTrigger.addEventListener('refreshInit', resize);
  ScrollTrigger.addEventListener('refresh', onRefresh);

  return {
    resize,
    goTo(index) {
      const panel = panels()[index];
      if (!panel) return;
      if (span) {
        const centred = panel.offsetLeft - Math.max(0, (window.innerWidth - panel.offsetWidth) / 2);
        scrollTo(pageTop(section) + clamp(centred, 0, span));
      } else {
        rail.scrollTo({
          left: panel.offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft),
          behavior: calm ? 'auto' : 'smooth',
        });
      }
    },
    destroy() {
      events.abort();
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener('refreshInit', resize);
      ScrollTrigger.removeEventListener('refresh', onRefresh);
    },
  };
}
