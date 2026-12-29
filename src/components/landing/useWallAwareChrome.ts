import { useCallback, useEffect } from 'react';
import type { RefObject } from 'react';
import { find, findAll, isWide } from '../../lib/landing/dom';
import { ScrollTrigger, gsap } from '../../lib/motion';

/**
 * The navigation is white over the blue walls and dark on a white bar
 * elsewhere. The phone bar with the price appears once the opening has gone
 * and steps aside for the guide, the swipe cards and the price itself.
 */
export function useWallAwareChrome(rootRef: RefObject<HTMLElement | null>): () => void {
  const refresh = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const box = (selector: string) => find(root, selector).getBoundingClientRect();
    const h = window.innerHeight;
    const onWall = findAll(root, '[data-wall]').some((wall) => {
      const b = wall.getBoundingClientRect();
      return b.top <= 34 && b.bottom > 34;
    });
    find(root, '.nav').classList.toggle('day', !onWall);

    const priceButton = box('.price .btn');
    const reader = box('.reader');
    const cards = box('.pin');
    const phone = !isWide();
    const covers =
      (priceButton.top < h && priceButton.bottom > 0) ||
      (phone && reader.top < h * 0.5 && reader.bottom > h * 0.6) ||
      (phone && cards.top < h * 0.55 && cards.bottom > h * 0.5);
    find(root, '.bar').classList.toggle(
      'on',
      box('.stagewrap').bottom < h * 0.4 && !covers && box('.lastwrap').top > h * 0.8
    );
  }, [rootRef]);

  useEffect(() => {
    let dirty = true;
    const mark = () => {
      dirty = true;
    };
    const tick = () => {
      if (!dirty) return;
      dirty = false;
      refresh();
    };
    window.addEventListener('scroll', mark, { passive: true });
    ScrollTrigger.addEventListener('refresh', mark);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener('scroll', mark);
      ScrollTrigger.removeEventListener('refresh', mark);
      gsap.ticker.remove(tick);
    };
  }, [refresh]);

  return refresh;
}
