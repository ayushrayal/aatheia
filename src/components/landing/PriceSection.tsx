import { useLayoutEffect, useRef } from 'react';
import { GUIDE_PAGE_SIZE, guidePage } from '../../data/landing/assets';
import { FAN_PAGES, INCLUDED } from '../../data/landing/price';
import { PRICE } from '../../data/pricing';
import { isWide } from '../../lib/landing/dom';
import { gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { PolicyLink, RevealHeading, StartButton } from './shared';

export function PriceSection() {
  return (
    <section className="price" id="price">
      <div className="box">
        <PageFan />
        <div className="ptx">
          <RevealHeading className="rv">Read it before your next haircut</RevealHeading>
          <p className="amount">{PRICE.label}</p>
          <p className="lede">One payment for the complete guide. It’s yours to keep.</p>
          <ul className="incl">
            {INCLUDED.map((item) => (
              <li key={item.title}>
                {item.title}
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          <StartButton placement="price" light />
          <p className="fine">
            Includes one free revision. If it isn’t for you, email us for a refund. You don’t have to give a reason.{' '}
            <PolicyLink policy="Refunds">Read the refund policy</PolicyLink>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Guide pages that spread like a hand of cards as they come into view. */
function PageFan() {
  const { who, calm } = useLanding();
  const { book, pages } = FAN_PAGES[who];
  const ref = useRef<HTMLDivElement>(null);
  const spread = useRef({ v: calm ? 1 : 0 });

  const draw = () => {
    const { v } = spread.current;
    const width = isWide() ? 1 : 0.72;
    ref.current?.querySelectorAll('img').forEach((img, i) => {
      img.style.transform = `translate(${(i - 2) * 20 * v * width}px,${(4 - i) * 2}px) rotate(${(i - 2) * 9.5 * width * v}deg)`;
    });
  };

  useLayoutEffect(draw, [who]);

  useLayoutEffect(() => {
    if (calm) return;
    const tween = gsap.to(spread.current, {
      v: 1,
      ease: 'none',
      onUpdate: draw,
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'center 55%', scrub: 0.6, onRefresh: draw },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.revert();
    };
  }, [calm]);

  return (
    <div className="fan" aria-hidden="true" ref={ref}>
      {pages.map((page) => (
        <img key={`${book}-${page}`} loading="lazy" src={guidePage(book, page)} alt="" {...GUIDE_PAGE_SIZE} />
      ))}
    </div>
  );
}
