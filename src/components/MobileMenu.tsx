import { NAV_LINKS } from '../data/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuiz: () => void;
}

export function MobileMenu({ isOpen, onClose, onOpenQuiz }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      className={`menu${isOpen ? ' on' : ''}`}
      aria-hidden={!isOpen}
    >
      {NAV_LINKS.map((link) => (
        <a key={link.href} href={link.href} onClick={onClose}>
          {link.label}
        </a>
      ))}
      <button
        type="button"
        className="menu-cta"
        onClick={() => {
          onClose();
          onOpenQuiz();
        }}
      >
        Start your style quiz
      </button>
    </div>
  );
}
