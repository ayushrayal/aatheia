import { useEffect } from 'react';
import { MOTION, ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion';

/**
 * Subtle GSAP motion for the landing page.
 *
 * - Hero: one short entrance on load (opacity only on interactive elements,
 *   so buttons are clickable from the first frame).
 * - `.rv` elements: fade + slight rise as they enter the viewport, once.
 * - Editorial gallery images and review cards: gentle staggered entrance, once.
 *
 * No scroll-jacking, no pinning, and nothing runs when the visitor prefers
 * reduced motion (the CSS keeps everything visible in that case).
 */
export function useRevealOnScroll(): void {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.classList.remove('js');
      return;
    }
    root.classList.add('js');

    const ctx = gsap.context(() => {
      // Hero entrance
      const heroCopy = gsap.utils.toArray<HTMLElement>(
        '.hero .eb, .hero .h1, .hero .lead, .hero .acts, .hero .mp'
      );
      if (heroCopy.length) {
        gsap.from(heroCopy, {
          opacity: 0,
          y: 18,
          duration: MOTION.reveal,
          ease: MOTION.ease,
          stagger: MOTION.stagger,
          clearProps: 'transform,opacity',
        });
      }
      const heroImages = gsap.utils.toArray<HTMLElement>('.hero .cl__main, .hero .cl .s');
      if (heroImages.length) {
        gsap.from(heroImages, {
          opacity: 0,
          y: 24,
          duration: 1,
          ease: MOTION.ease,
          stagger: 0.12,
          delay: 0.1,
          clearProps: 'transform,opacity',
        });
      }

      // Section headings and steps (start hidden via `.js .rv` in CSS)
      const reveal = gsap.utils.toArray<HTMLElement>('.rv');
      gsap.set(reveal, { y: 22 });
      ScrollTrigger.batch(reveal, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: MOTION.reveal,
            ease: MOTION.ease,
            stagger: MOTION.stagger,
            overwrite: true,
          }),
      });

      // Gentle image and card entrances
      const groups = ['.rv-row .rc', '.bys__card'];
      for (const selector of groups) {
        const items = gsap.utils.toArray<HTMLElement>(selector);
        if (!items.length) continue;
        gsap.set(items, { opacity: 0, y: 20 });
        ScrollTrigger.batch(items, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: MOTION.reveal,
              ease: MOTION.ease,
              stagger: 0.1,
              overwrite: true,
              clearProps: 'transform',
            }),
        });
      }
    });

    // Images that load late change the page height: recalculate trigger points.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);
}
