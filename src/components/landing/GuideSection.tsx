import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { guidePage } from '../../data/landing/assets';
import { SAMPLE_GUIDES } from '../../data/landing/sampleGuides';
import type { GuideSpread } from '../../data/landing/sampleGuides';
import type { GuideBookId } from '../../data/landing/types';
import { isWide } from '../../lib/landing/dom';
import { track } from '../../lib/landing/track';
import { gsap } from '../../lib/motion';
import { GuideReader } from './GuideReader';
import { useLanding } from './LandingContext';
import { GuidePageImage, RevealHeading } from './shared';

/** What the book shows: two resting pages and, while turning, the leaf in between. */
interface BookView {
  left: string | null;
  right: string | null;
  turn: { front: string | null; back: string | null; forward: boolean; to: number } | null;
}

const COVER: BookView = { left: null, right: '01', turn: null };

const preload = (book: GuideBookId, spread: GuideSpread) =>
  Promise.all(
    [spread.left, spread.right].map((page) => {
      if (!page) return undefined;
      const img = new Image();
      img.src = guidePage(book, page);
      return img.decode().catch(() => undefined);
    })
  );

/** The sample guide. Desktop: a book that opens. Phones and tablets: GuideReader. */
export function GuideSection() {
  const { who, calm } = useLanding();
  const { book, spreads } = SAMPLE_GUIDES[who];

  const [shownFor, setShownFor] = useState(who);
  const [at, setAt] = useState(0);
  const [view, setView] = useState<BookView>(COVER);
  const [isOpen, setIsOpen] = useState(false);
  const busy = useRef(false);
  const whoRef = useRef(who);

  // The other person's guide starts closed, on its cover.
  if (shownFor !== who) {
    setShownFor(who);
    setAt(0);
    setView(COVER);
    setIsOpen(false);
  }
  useLayoutEffect(() => {
    whoRef.current = who;
    busy.current = false;
  }, [who]);

  const sceneRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  // The book rises off the table as it scrolls into view.
  useEffect(() => {
    if (calm) return;
    const tween = gsap.from(bookRef.current, {
      rotationX: 46,
      rotationZ: -9,
      y: 160,
      scale: 0.78,
      ease: 'none',
      scrollTrigger: { trigger: sceneRef.current, start: 'top 100%', end: 'top 22%', scrub: 0.6 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.revert();
    };
  }, [calm]);

  async function turnTo(to: number) {
    if (busy.current || to === at || !spreads[to]) return;
    const from = spreads[at];
    const next = spreads[to];
    const forward = to > at;
    setAt(to);
    track('guide_page', { spread: to, shown_for: who });
    if (calm || !isWide()) {
      setView({ left: next.left, right: next.right, turn: null });
      setIsOpen(to > 0);
      return;
    }
    busy.current = true;
    await preload(book, next);
    if (whoRef.current !== who) return;
    setView(
      forward
        ? {
            left: from.left,
            right: next.right,
            turn: { front: from.right, back: next.left, forward, to },
          }
        : {
            left: next.left,
            right: from.right,
            turn: { front: next.right, back: from.left, forward, to },
          }
    );
    setIsOpen(to > 0);
  }

  // Turn the leaf, then settle on the two pages underneath.
  const { turn } = view;
  useLayoutEffect(() => {
    const leaf = flipRef.current;
    if (!turn || !leaf) return;
    const shades = leaf.querySelectorAll('s');
    const next = spreads[turn.to];
    const tween = gsap.fromTo(
      leaf,
      { rotationY: turn.forward ? 0 : -180 },
      {
        rotationY: turn.forward ? -180 : 0,
        duration: 1.15,
        ease: 'sine.inOut',
        force3D: true,
        onUpdate() {
          gsap.set(shades, { opacity: Math.sin(this.progress() * Math.PI) * 0.16 });
        },
        onComplete() {
          setView({ left: next.left, right: next.right, turn: null });
          busy.current = false;
        },
      }
    );
    return () => {
      tween.kill();
    };
  }, [turn, spreads]);

  const page = (n: string | null) => n && <GuidePageImage key={`${book}-${n}`} book={book} page={n} />;

  return (
    <section className="guide" id="guide">
      <div className="wrap gl">
        <div>
          <RevealHeading className="rv">Go on, open it</RevealHeading>
          <p className="lede">
            Real pages from guides we’ve made, with faces and names hidden. Yours runs to around 30.
          </p>
          <SpreadNote key={who} spread={spreads[at]} />
          <div className="pager">
            <button type="button" id="next" disabled={at === spreads.length - 1} onClick={() => void turnTo(at + 1)}>
              {at ? 'Turn the page' : 'Open the guide'}
            </button>
            <button type="button" id="prev" disabled={!at} onClick={() => void turnTo(at - 1)}>
              Back
            </button>
          </div>
        </div>
        <div className="scene" ref={sceneRef}>
          <div className="book" ref={bookRef}>
            <div className={isOpen ? 'shift open' : 'shift'}>
              <div className="leaf l">{page(view.left)}</div>
              <div className="leaf r">{page(view.right)}</div>
              {turn && (
                <div className="flip" ref={flipRef}>
                  <div>
                    {page(turn.front)}
                    <s />
                  </div>
                  <div>
                    {page(turn.back)}
                    <s />
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="rail2" role="group" aria-label="Jump to pages">
            {spreads.map((spread, i) => (
              <button
                key={`${who}-${spread.right}`}
                type="button"
                aria-label={spread.title}
                aria-current={i === at}
                onClick={() => void turnTo(i)}
              >
                <img loading="lazy" src={guidePage(book, spread.left ?? spread.right)} alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <GuideReader />
    </section>
  );
}

/** Title and text for the open pages: the old lines leave, then the new ones arrive. */
function SpreadNote({ spread }: { spread: GuideSpread }) {
  const { calm } = useLanding();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(spread);
  const first = useRef(shown);

  useEffect(() => {
    if (spread === shown || !ref.current) return;
    if (calm) {
      setShown(spread);
      return;
    }
    const tween = gsap.to(ref.current.children, {
      y: -10,
      opacity: 0,
      duration: 0.2,
      overwrite: true,
      onComplete: () => setShown(spread),
    });
    return () => {
      tween.kill();
    };
  }, [spread, shown, calm]);

  useLayoutEffect(() => {
    if (calm || !ref.current || first.current === shown) return;
    first.current = shown;
    gsap.fromTo(
      ref.current.children,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', overwrite: true }
    );
  }, [shown, calm]);

  return (
    <div className="look" aria-live="polite" ref={ref}>
      <h3>{shown.title}</h3>
      <p>{shown.text}</p>
    </div>
  );
}
