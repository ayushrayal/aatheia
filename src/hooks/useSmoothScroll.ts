import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion';

let lenisInstance: Lenis | null = null;

/**
 * Extra space above an anchored section. The fixed header is already covered
 * by the page's scroll-padding-top, which Lenis honours, so only the
 * no-Lenis fallback needs the header height.
 */
function headerOffset(): number {
  const header = document.getElementById('hd');
  return (header?.getBoundingClientRect().height ?? 72) + 4;
}

/**
 * Smooth scroll to an in-page target. Uses Lenis when it is running,
 * otherwise falls back to the browser.
 */
export function scrollToTarget(target: string | HTMLElement | number): void {
  if (lenisInstance && !lenisInstance.isStopped) {
    lenisInstance.scrollTo(target);
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset();
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/**
 * Lenis smooth scrolling for wheel and trackpad, driven by GSAP's ticker so
 * ScrollTrigger animations stay in sync. Touch scrolling stays native (best
 * feel and performance on phones). Nested scrollers (carousels, the quiz and
 * policy dialogs) keep their own native scrolling. Lenis pauses whenever a
 * dialog or the mobile menu locks the page, and is skipped entirely for
 * visitors who prefer reduced motion.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      allowNestedScroll: true,
    });
    lenisInstance = lenis;
    document.documentElement.classList.add('has-lenis');

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pause while the page is locked by a dialog or the menu.
    const html = document.documentElement;
    const body = document.body;
    const syncLock = () => {
      const locked = html.style.overflow === 'hidden' || body.style.overflow === 'hidden';
      if (locked && !lenis.isStopped) lenis.stop();
      else if (!locked && lenis.isStopped) lenis.start();
    };
    const mo = new MutationObserver(syncLock);
    mo.observe(html, { attributes: true, attributeFilter: ['style'] });
    mo.observe(body, { attributes: true, attributeFilter: ['style'] });

    // In-page anchors: smooth, offset for the fixed header. Waits a frame so
    // the mobile menu can release its scroll lock first.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      const target = href === '#top' || href === '#' ? null : document.querySelector<HTMLElement>(href);
      if (href !== '#top' && href !== '#' && !target) return;
      e.preventDefault();
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          syncLock();
          if (target) lenis.scrollTo(target, { duration: 1.1 });
          else lenis.scrollTo(0, { duration: 1.1 });
          if (history.replaceState) history.replaceState(null, '', href === '#' ? ' ' : href);
        })
      );
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      mo.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
      document.documentElement.classList.remove('has-lenis');
    };
  }, []);
}
