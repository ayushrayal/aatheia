import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuiz: () => void;
}

export function MobileMenu({ isOpen, onClose, onOpenQuiz }: MobileMenuProps) {
  // Lock page scroll and allow Escape to close while the menu is open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-menu"
      className={`menu${isOpen ? ' on' : ''}`}
      data-lenis-prevent
      aria-hidden={!isOpen}
    >
      <nav aria-label="Mobile navigation" className="menu-links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={onClose} tabIndex={isOpen ? 0 : -1}>
            {link.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="btn menu-cta"
        tabIndex={isOpen ? 0 : -1}
        onClick={() => {
          onClose();
          onOpenQuiz();
        }}
      >
        Start your style quiz <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
