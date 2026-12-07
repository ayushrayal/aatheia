import { useEffect, useRef } from 'react';
import { VISUAL_DIRECTION_ITEMS } from '../data/visualDirection';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion';
import { StyleCarousel } from './StyleCarousel';

/** "A closer look": one editorial card at a time, moved by swipe or dots. */
export function VisualDirectionSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Words fade up one after another when the heading comes into view.
  useEffect(() => {
    const h = headingRef.current;
    if (!h || prefersReducedMotion()) return;
    const words = h.querySelectorAll<HTMLElement>('.vd-word');
    const ctx = gsap.context(() => {
      gsap.set(words, { opacity: 0, y: '0.3em' });
      ScrollTrigger.create({
        trigger: h,
        start: 'top 88%',
        once: true,
        onEnter: () =>
          gsap.to(words, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07 }),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="visual-editorial" id="visual-direction">
      <div className="w">
        <div className="eb">A closer look</div>
        <h2 className="h h2 vd-title" ref={headingRef}>
          <span className="vd-word">The</span> <strong className="vd-word">details</strong>{' '}
          <span className="vd-word">that</span> <span className="vd-word">shape</span>{' '}
          <em className="vd-word">your direction.</em>
        </h2>
        <StyleCarousel
          label="A closer look at your guide"
          width="100%"
          className="sc--single sc--look"
          items={VISUAL_DIRECTION_ITEMS.map((item) => ({
            key: item.id,
            content: (
              <article className="look-card">
                <div className="look-card__media">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="look-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ),
          }))}
        />
      </div>
    </section>
  );
}
