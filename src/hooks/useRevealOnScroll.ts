import { useEffect } from 'react';

/**
 * Observes elements with the `.rv` class and adds `.in` when they enter the viewport.
 */
export function useRevealOnScroll(): void {
  useEffect(() => {
    document.documentElement.classList.add('js');

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.rv'));
    if (!elements.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
