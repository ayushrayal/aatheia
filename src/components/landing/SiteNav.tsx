import type { StyleVars } from '../../data/landing/types';
import { SECTION_LINKS } from '../../data/landing/navigation';
import { useLanding } from './LandingContext';
import { StartButton } from './shared';

export function SiteNav({ isMenuOpen, onToggleMenu }: { isMenuOpen: boolean; onToggleMenu: () => void }) {
  const { who, setWho } = useLanding();
  return (
    <header className="nav" id="nav">
      <a className="logo" href="#top">
        Aatheia
      </a>
      <div className="who" role="group" aria-label="Show the page for">
        {(['him', 'her'] as const).map((w) => (
          <button key={w} type="button" aria-pressed={who === w} onClick={() => w !== who && setWho(w)}>
            {w === 'him' ? 'Him' : 'Her'}
          </button>
        ))}
      </div>
      <nav aria-label="Main">
        {SECTION_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <StartButton placement="nav" />
      <button
        type="button"
        className="burger"
        id="burger"
        aria-label={isMenuOpen ? 'Close menu' : 'Menu'}
        aria-expanded={isMenuOpen}
        aria-controls="menu"
        onClick={onToggleMenu}
      />
    </header>
  );
}

const order = (i: number): StyleVars => ({ '--i': i });

export function MobileMenu({ isOpen }: { isOpen: boolean }) {
  const { continueQuiz } = useLanding();
  return (
    <div className="menu" id="menu" inert={!isOpen}>
      <div>
        {SECTION_LINKS.map((link, i) => (
          <a key={link.href} href={link.href} style={order(i)}>
            {link.label}
          </a>
        ))}
        <button type="button" style={order(SECTION_LINKS.length)} onClick={continueQuiz}>
          Continue my guide
        </button>
      </div>
      <StartButton placement="menu" light />
    </div>
  );
}
