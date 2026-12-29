import { useEffect, useLayoutEffect, useRef } from 'react';
import { GUIDE_PAGE_SIZE, guidePage } from '../../data/landing/assets';
import { FAN_PAGES, INCLUDED } from '../../data/landing/price';
import { PRICE } from '../../data/pricing';
import { createFanEngine } from '../../lib/landing/fanEngine';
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

/** Guide pages fanned out like a hand of cards, dealt one after another. */
function PageFan() {
  const { who, calm, isCovered } = useLanding();
  const { book, pages } = FAN_PAGES[who];
  const ref = useRef<HTMLDivElement>(null);
  const covered = useRef(isCovered);

  useEffect(() => {
    covered.current = isCovered;
  }, [isCovered]);

  useLayoutEffect(() => {
    if (!ref.current) return;
    const engine = createFanEngine(ref.current, calm, () => covered.current);
    return () => engine.destroy();
  }, [who, calm]);

  return (
    <div className="fan" aria-hidden="true" ref={ref}>
      {pages.map((page) => (
        <img key={`${book}-${page}`} loading="lazy" src={guidePage(book, page)} alt="" {...GUIDE_PAGE_SIZE} />
      ))}
    </div>
  );
}
