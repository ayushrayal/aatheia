import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Shared easing/durations so every animation on the site feels the same. */
export const MOTION = {
  ease: 'power2.out',
  reveal: 0.8,
  quick: 0.32,
  stagger: 0.08,
} as const;

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger };
