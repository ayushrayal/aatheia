import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Who } from '../../data/landing/types';
import { lockPageScroll, scrollPageTo, useSmoothScroll } from '../../hooks/useSmoothScroll';
import { isWide, pageTop } from '../../lib/landing/dom';
import { track } from '../../lib/landing/track';
import { ScrollTrigger, prefersReducedMotion } from '../../lib/motion';
import type { PolicyKey } from '../../types';
import { AskedSection } from './AskedSection';
import { EnlargedPage } from './EnlargedPage';
import type { EnlargedPicture } from './EnlargedPage';
import { FaqSection } from './FaqSection';
import { GuideSection } from './GuideSection';
import { LandingContext } from './LandingContext';
import type { LandingContextValue } from './LandingContext';
import { LandingFooter } from './LandingFooter';
import { LastSection } from './LastSection';
import { MobileMenu, SiteNav } from './SiteNav';
import { PartsSection } from './PartsSection';
import { PriceSection } from './PriceSection';
import { ReviewsSection } from './ReviewsSection';
import { SendSection } from './SendSection';
import { StickyBar } from './StickyBar';
import { StorySection } from './StorySection';
import { useWallAwareChrome } from './useWallAwareChrome';

interface LandingPageProps {
  onOpenQuiz: () => void;
  onOpenPolicy: (key: PolicyKey) => void;
  /** The quiz or a policy is open on top of the page. */
  isDialogOpen: boolean;
}

/** `?for=her` opens the page on her version (used by ads). */
function initialWho(): Who {
  const asked = new URLSearchParams(window.location.search).get('for') ?? '';
  return /^(her|women|woman|female)$/i.test(asked) ? 'her' : 'him';
}

/** Version 2 landing page, built from the client-approved design. */
export function LandingPage({ onOpenQuiz, onOpenPolicy, isDialogOpen }: LandingPageProps) {
  useSmoothScroll();
  const rootRef = useRef<HTMLDivElement>(null);
  const [calm] = useState(prefersReducedMotion);
  const [who, setWhoState] = useState<Who>(initialWho);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [enlarged, setEnlarged] = useState<EnlargedPicture | null>(null);

  const refreshChrome = useWallAwareChrome(rootRef);

  /* ---------------------------- menu and links --------------------------- */

  const setMenu = useCallback((open: boolean) => {
    setIsMenuOpen(open);
    lockPageScroll(open);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      document.getElementById('burger')?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMenuOpen, setMenu]);

  // In-page links glide to their section.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('.lp a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!link || !target) return;
      e.preventDefault();
      setMenu(false);
      const below = link.hash === '#guide' && isWide() ? 60 : 0;
      scrollPageTo(link.hash === '#top' ? 0 : pageTop(target) + below);
      history.replaceState(null, '', link.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [setMenu]);

  /* ------------------------------ him / her ------------------------------ */

  const keepScroll = useRef<number | null>(null);
  const setWho = useCallback((next: Who) => {
    keepScroll.current = window.scrollY;
    setWhoState(next);
  }, []);

  // Runs after every section has rendered the other person's content.
  useLayoutEffect(() => {
    if (keepScroll.current === null) return;
    const y = keepScroll.current;
    keepScroll.current = null;
    ScrollTrigger.refresh();
    window.scrollTo(0, y);
    refreshChrome();
    track('switch_view', { shown_for: who });
  }, [who, refreshChrome]);

  // Every section below moves when the page changes height: late images and
  // fonts, or a phone browser (in-app browsers above all) resizing its window.
  // Measure again, or the scroll animations would run too early or too late.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let height = root.offsetHeight;
    let timer = 0;
    const observer = new ResizeObserver(() => {
      if (Math.abs(root.offsetHeight - height) < 2) return;
      height = root.offsetHeight;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const context = useMemo<LandingContextValue>(() => {
    const openQuiz = () => {
      setMenu(false);
      onOpenQuiz();
    };
    return {
      who,
      setWho,
      calm,
      startQuiz: (placement) => {
        track('cta_click', { placement, shown_for: who });
        openQuiz();
      },
      continueQuiz: openQuiz,
      openPolicy: onOpenPolicy,
      enlarge: (src, alt) => setEnlarged({ src, alt }),
      isCovered: isDialogOpen || isMenuOpen || enlarged !== null,
    };
  }, [who, setWho, calm, setMenu, onOpenQuiz, onOpenPolicy, isDialogOpen, isMenuOpen, enlarged]);

  return (
    <LandingContext value={context}>
      <div className={isMenuOpen ? 'lp open' : 'lp'} data-who={who} ref={rootRef}>
        <a className="skip" href="#guide">
          Skip to the guide
        </a>
        <SiteNav isMenuOpen={isMenuOpen} onToggleMenu={() => setMenu(!isMenuOpen)} />
        <MobileMenu isOpen={isMenuOpen} />

        <main id="top">
          <StorySection />
          <AskedSection />
          <GuideSection />
          <PartsSection />
          <SendSection />
          <ReviewsSection />
          <PriceSection />
          <FaqSection />
          <LastSection />
        </main>

        <LandingFooter />
        <StickyBar />
        <EnlargedPage picture={enlarged} onClose={() => setEnlarged(null)} />
      </div>
    </LandingContext>
  );
}
