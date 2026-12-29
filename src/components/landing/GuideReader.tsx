import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { GUIDE_PAGE_SIZE, guidePage, guidePageAlt } from '../../data/landing/assets';
import { SAMPLE_GUIDES } from '../../data/landing/sampleGuides';
import type { StyleVars } from '../../data/landing/types';
import { scrollPageTo } from '../../hooks/useSmoothScroll';
import { pageTop } from '../../lib/landing/dom';
import { createReaderEngine } from '../../lib/landing/readerEngine';
import type { ReaderEngine } from '../../lib/landing/readerEngine';
import { track } from '../../lib/landing/track';
import { gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { enlargeProps } from './shared';

/** Phones and tablets: the sample guide, turned by scrolling or a sideways swipe. */
export function GuideReader() {
  const { who, calm, enlarge } = useLanding();
  const { book, spreads } = SAMPLE_GUIDES[who];
  const pages = useMemo(
    () => spreads.flatMap((s, i) => [s.left, s.right].filter((n) => n !== null).map((n) => ({ n, spread: i }))),
    [spreads]
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ReaderEngine | null>(null);
  const [now, setNow] = useState(0);
  const [shownFor, setShownFor] = useState(who);
  if (shownFor !== who) {
    setShownFor(who);
    setNow(0);
  }
  const spread = pages[Math.min(now, pages.length - 1)].spread;

  useLayoutEffect(() => {
    if (!rootRef.current) return;
    const engine = createReaderEngine(rootRef.current, { calm, scrollTo: scrollPageTo, onPage: setNow });
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [calm]);

  useLayoutEffect(() => {
    engineRef.current?.setPages();
  }, [pages, calm]);

  // The caption changes with the spread, not with every page.
  const shown = useRef({ who, spread });
  useLayoutEffect(() => {
    const last = shown.current;
    if (last.who === who && last.spread === spread) return;
    shown.current = { who, spread };
    if (last.who !== who) return;
    track('guide_page', { spread, shown_for: who });
    if (calm || !textRef.current) return;
    gsap.fromTo(
      textRef.current.children,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out', overwrite: true }
    );
  }, [who, spread, calm]);

  return (
    <div className="reader" ref={rootRef} style={{ '--n': pages.length - 1 } as StyleVars}>
      <div className="rd" role="group" aria-label="Sample guide. Scroll to turn the pages">
        <div className="rdn" aria-live="polite" ref={textRef}>
          <h3>{spreads[spread].title}</h3>
          <p>{spreads[spread].text}</p>
        </div>
        <div className="deck">
          <div
            className="dk"
            onKeyDown={(e) => {
              const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
              if (!by) return;
              e.preventDefault();
              engineRef.current?.goTo(engineRef.current.current() + by);
            }}
          >
            {pages.map(({ n }, i) => (
              <figure key={`${book}-${n}`} style={{ zIndex: 50 - i }}>
                <img
                  // The engine sets src when the reader is close.
                  data-src={guidePage(book, n)}
                  {...GUIDE_PAGE_SIZE}
                  {...enlargeProps(() => enlarge(guidePage(book, n), guidePageAlt(n)))}
                  alt={guidePageAlt(n)}
                  tabIndex={i === now ? 0 : -1}
                />
                <s />
              </figure>
            ))}
          </div>
        </div>
        <div className="rdb">
          <span>
            {now + 1} of {pages.length}
          </span>
          <i aria-hidden="true">
            <b />
          </i>
          <button
            type="button"
            onClick={() => {
              const next = document.getElementById('parts');
              if (next) scrollPageTo(pageTop(next));
            }}
          >
            Skip ahead
          </button>
        </div>
      </div>
    </div>
  );
}
