import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';

interface HeaderProps {
  answeredCount: number;
  isQuizOpen: boolean;
  isMobileMenuOpen: boolean;
  onOpenQuiz: () => void;
  onToggleMobileMenu: () => void;
}

export function Header({
  answeredCount,
  isQuizOpen,
  isMobileMenuOpen,
  onOpenQuiz,
  onToggleMobileMenu,
}: HeaderProps) {
  const showResume = answeredCount > 0 && !isQuizOpen;
  const resumeLabel =
    answeredCount === 10 ? 'Review your quiz' : `Resume quiz · ${answeredCount}/10`;

  return (
    <header id="hd">
      <div className="w">
        <a className="logo" href="#top">
          AATHEIA
        </a>

        <nav aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`btn btn--outline resume-btn${showResume ? ' on' : ''}`}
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
