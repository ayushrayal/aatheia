import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';

interface HeaderProps {
  answeredCount: number;
  totalCount: number;
  isQuizComplete: boolean;
  isQuizOpen: boolean;
  isMobileMenuOpen: boolean;
  onOpenQuiz: () => void;
  onToggleMobileMenu: () => void;
}

export function Header({
  answeredCount,
  totalCount,
  isQuizComplete,
  isQuizOpen,
  isMobileMenuOpen,
  onOpenQuiz,
  onToggleMobileMenu,
}: HeaderProps) {
  const showResume = answeredCount > 0 && !isQuizOpen;
  const resumeLabel = isQuizComplete ? (
    <>
      <span className="resume-btn__full">Review your quiz</span>
      <span className="resume-btn__short">Review</span>
    </>
  ) : (
    <>
      <span className="resume-btn__full">Resume quiz</span>
      <span className="resume-btn__short">Resume</span>
      {totalCount > 0 && (
        <span className="resume-btn__count">
          {answeredCount}/{totalCount}
        </span>
      )}
    </>
  );

  // Scroll spy: underline the section currently being read.
  const [activeHref, setActiveHref] = useState<string | null>(null);
  useEffect(() => {
    const targets = [
      document.querySelector<HTMLElement>('.hero'),
      ...NAV_LINKS.map((l) => document.querySelector<HTMLElement>(l.href)),
    ].filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActiveHref(hit.target.classList.contains('hero') ? null : `#${hit.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <header id="hd">
      <div className="w">
        <a className="logo" href="#top">
          AATHEIA
        </a>

        <nav aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeHref === link.href ? 'is-active' : undefined}
              aria-current={activeHref === link.href ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`btn btn--outline resume-btn${showResume ? ' on' : ''}`}
          aria-label={isQuizComplete ? 'Review your quiz' : 'Resume quiz'}
          onClick={onOpenQuiz}
        >
          {resumeLabel}
        </button>

        <button type="button" className="btn" onClick={onOpenQuiz}>
          Start your style quiz
        </button>

        <button
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          className="btn-link btn-link--plain mb"
          onClick={onToggleMobileMenu}
        >
          {isMobileMenuOpen ? (
            <>
              CLOSE <X size={16} aria-hidden="true" />
            </>
          ) : (
            <>
              MENU <Menu size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </header>
  );
}
