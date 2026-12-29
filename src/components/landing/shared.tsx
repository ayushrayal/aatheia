import { useEffect, useLayoutEffect, useRef } from 'react';
import type { ComponentProps, CSSProperties, KeyboardEvent, ReactNode, RefObject } from 'react';
import { GUIDE_PAGE_SIZE, guidePage, guidePageAlt } from '../../data/landing/assets';
import type { GuideBookId, Note, StyleVars } from '../../data/landing/types';
import { SplitText, gsap } from '../../lib/motion';
import type { PolicyKey } from '../../types';
import { useLanding } from './LandingContext';

/** "Get my style guide": opens the quiz. */
export function StartButton({ placement, light }: { placement: string; light?: boolean }) {
  const { startQuiz } = useLanding();
  return (
    <button type="button" className={light ? 'btn lt' : 'btn'} onClick={() => startQuiz(placement)}>
      Get my style guide
    </button>
  );
}

/** Section heading whose lines rise into place the first time it is seen. */
export function RevealHeading({
  id,
  className,
  style,
  children,
}: {
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: string;
}) {
  const { calm } = useLanding();
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (calm) return;
    let split: SplitText | null = null;
    let alive = true;
    void document.fonts.ready.then(() => {
      if (!alive || !ref.current) return;
      split = SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'ln',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 112,
            duration: 1.05,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
          }),
      });
    });
    return () => {
      alive = false;
      split?.revert();
    };
  }, [calm]);

  return (
    <h2 id={id} className={className} style={style} ref={ref}>
      {children}
    </h2>
  );
}

/** A page of a sample guide; tap, Enter or Space enlarges it. */
export function GuidePageImage({
  book,
  page,
  ...rest
}: { book: GuideBookId; page: string } & Omit<ComponentProps<'img'>, 'src' | 'alt'>) {
  const { enlarge } = useLanding();
  const src = guidePage(book, page);
  const alt = guidePageAlt(page);
  return (
    <img
      src={src}
      {...GUIDE_PAGE_SIZE}
      {...enlargeProps(() => enlarge(src, alt))}
      alt={alt}
      {...rest}
    />
  );
}

export function enlargeProps(open: () => void) {
  return {
    tabIndex: 0,
    role: 'button',
    onClick: open,
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      open();
    },
  };
}

/** Shows only part of a picture; the --x0/--x1/--y0/--y1 box is set in `style`. */
export function Crop({ src, alt, style }: { src: string; alt: string; style: StyleVars }) {
  return (
    <span className="crop" style={style}>
      <img loading="lazy" src={src} alt={alt} />
    </span>
  );
}

export function NoteColumns({ notes }: { notes: Note[] }) {
  return (
    <ul className="cols">
      {notes.map((n) => (
        <li key={n.title}>
          <b>{n.title}</b>
          <span>{n.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Each policy has its own address (/#refunds), which App.tsx also opens on load. */
export function PolicyLink({ policy, children }: { policy: PolicyKey; children: ReactNode }) {
  const { openPolicy } = useLanding();
  return (
    <a
      href={`#${policy.toLowerCase()}`}
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        openPolicy(policy);
      }}
    >
      {children}
    </a>
  );
}

/** Animate an element in when `key` changes, but not the first time it is shown. */
export function useSwapAnimation(
  ref: RefObject<HTMLElement | null>,
  key: string | number,
  animate: (el: HTMLElement) => gsap.core.Tween
): void {
  const { calm } = useLanding();
  const last = useRef(key);
  useLayoutEffect(() => {
    if (last.current === key) return;
    last.current = key;
    if (calm || !ref.current) return;
    const tween = animate(ref.current);
    return () => {
      tween.progress(1).kill();
    };
    // `animate` describes the same motion on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, calm]);
}

/** The standard swap: the new content's blocks slide in one after another. */
export const slideIn = (from: { x?: number; y?: number }) => (el: HTMLElement) =>
  gsap.from(el.children, {
    opacity: 0,
    ...from,
    duration: 0.55,
    stagger: 0.05,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });
