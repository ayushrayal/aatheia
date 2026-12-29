import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion';

let lenis: Lenis | null = null;
let held = false;

/** Smooth wheel scrolling pauses while a dialog or the menu locks the page. */
function syncLock(): void {
  if (!lenis) return;
  const locked = held || document.documentElement.style.overflow === 'hidden';
  if (locked && !lenis.isStopped) lenis.stop();
  else if (!locked && lenis.isStopped) lenis.start();
}

/** Pause wheel smoothing without hiding the page's scrollbar (enlarged guide page). */
export function holdSmoothScroll(on: boolean): void {
  held = on;
  syncLock();
}

/** Lock or release page scrolling (mobile menu). */
export function lockPageScroll(locked: boolean): void {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  syncLock();
}

/** Scroll the page to a position: smooth, or instant for reduced motion. */
export function scrollPageTo(y: number): void {
  if (lenis) {
    syncLock();
    lenis.scrollTo(y, { duration: 1.1 });
  } else {
    window.scrollTo(0, y);
  }
}

/**
 * Lenis smooth scrolling for wheel and trackpad, driven by GSAP's ticker so
 * ScrollTrigger stays in sync. Touch scrolling stays native. Skipped for
 * visitors who prefer reduced motion.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const instance = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1.1,
      anchors: false,
      // The quiz and policy dialogs keep their own native scrolling.
      allowNestedScroll: true,
    });
    lenis = instance;

    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    // First in the queue: everything that reads scrollY runs after it.
    gsap.ticker.add(tick, false, true);
    gsap.ticker.lagSmoothing(0);

    const observer = new MutationObserver(syncLock);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    syncLock();

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);
}
