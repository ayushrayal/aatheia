import { gsap } from '../motion';
import { find, findAll } from './dom';
import { clamp } from './math';

/*
 * Review cards in an endless row: three copies of the list, always parked in
 * the middle one. Moves on every 7 seconds; pauses on hover, on keyboard
 * focus, while a dialog is open, and with the pause button.
 */
const SECONDS = 7;

export interface ReviewsEngine {
  move: (by: number) => void;
  setPaused: (paused: boolean) => void;
  /** Check again whether the clock may run (a dialog opened or closed). */
  sync: () => void;
  destroy: () => void;
}

export function createReviewsEngine(
  section: HTMLElement,
  count: number,
  {
    calm,
    isBlocked,
    onCurrent,
  }: { calm: boolean; isBlocked: () => boolean; onCurrent: (index: number) => void }
): ReviewsEngine {
  const viewport = find(section, '.rview');
  const list = find(section, '.rlist');
  const cards = findAll(list, '.rcard');
  let at = count;
  let x = 0;
  let paused = calm;
  let visible = false;
  let held = false;
  let tween: gsap.core.Tween | null = null;
  let drag: { x: number; from: number; on: boolean; since: number } | null = null;

  const stepWidth = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const perView = () => (window.innerWidth < 700 ? 1 : window.innerWidth < 1100 ? 2 : 3);
  const place = (v: number) => {
    x = v;
    list.style.transform = `translate3d(${v}px,0,0)`;
  };

  const clock = gsap.fromTo(
    find(section, '.rfoot i b'),
    { scaleX: 0 },
    { scaleX: 1, duration: SECONDS, ease: 'none', paused: true, onComplete: () => move(1) }
  );
  const sync = () => void clock.paused(paused || !visible || held || document.hidden || isBlocked());

  function show() {
    const n = perView();
    cards.forEach((card, i) => card.classList.toggle('in', i >= at && i < at + n));
    onCurrent(at % count);
  }

  function move(by: number) {
    at += by;
    show();
    clock.pause(0);
    viewport.setAttribute('aria-live', paused || held ? 'polite' : 'off');
    const o = { v: x };
    tween?.kill();
    tween = gsap.to(o, {
      v: -at * stepWidth(),
      duration: calm ? 0 : 0.95,
      ease: 'power3.inOut',
      onUpdate: () => place(o.v),
      onComplete: () => {
        if (at >= count * 2 || at < count) {
          // Same cards, back in the middle copy, without a visible jump.
          list.classList.add('jump');
          at = count + (((at % count) + count) % count);
          place(-at * stepWidth());
          show();
          void list.offsetWidth;
          list.classList.remove('jump');
        }
        sync();
      },
    });
  }

  const events = new AbortController();
  const { signal } = events;
  const hold = (on: boolean) => {
    held = on;
    sync();
  };
  viewport.addEventListener('pointerenter', (e) => void (e.pointerType === 'mouse' && hold(true)), { signal });
  viewport.addEventListener(
    'pointerleave',
    (e) => {
      if (e.pointerType === 'mouse' && !drag) hold(false);
    },
    { signal }
  );
  viewport.addEventListener('focusin', () => void (viewport.matches(':focus-visible') && hold(true)), { signal });
  viewport.addEventListener('focusout', () => hold(false), { signal });
  viewport.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button) return;
      tween?.kill();
      drag = { x: e.clientX, from: x, on: false, since: performance.now() };
    },
    { signal }
  );
  viewport.addEventListener(
    'pointermove',
    (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.on) {
        if (Math.abs(dx) < 7) return;
        drag.on = true;
        hold(true);
        viewport.classList.add('drag');
        viewport.setPointerCapture(e.pointerId);
      }
      place(drag.from + dx);
    },
    { signal }
  );
  const drop = (e: PointerEvent) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const fast = Math.abs(dx) / Math.max(1, performance.now() - drag.since) > 0.45;
    const dragged = drag.on;
    drag = null;
    viewport.classList.remove('drag');
    held = e.pointerType === 'mouse' && viewport.matches(':hover');
    if (e.type === 'pointercancel' || !dragged) {
      move(0);
      return;
    }
    move(clamp(Math.round(-dx / stepWidth()) || (fast ? -Math.sign(dx) : 0), -3, 3));
  };
  viewport.addEventListener('pointerup', drop, { signal });
  viewport.addEventListener('pointercancel', drop, { signal });

  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      sync();
    },
    { threshold: 0.35 }
  );
  observer.observe(viewport);
  document.addEventListener('visibilitychange', sync, { signal });
  const settle = () => {
    tween?.kill();
    place(-at * stepWidth());
    show();
  };
  window.addEventListener(
    'resize',
    () => {
      settle();
      sync();
    },
    { signal }
  );

  settle();
  let alive = true;
  void document.fonts.ready.then(() => {
    if (alive) place(-at * stepWidth());
  });

  return {
    move,
    setPaused(next) {
      paused = next || calm;
      sync();
    },
    sync,
    destroy() {
      alive = false;
      events.abort();
      observer.disconnect();
      tween?.kill();
      clock.kill();
    },
  };
}
