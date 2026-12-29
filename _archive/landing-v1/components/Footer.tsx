import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';
import { FOOTER_POLICY_LINKS } from '../data/policies';
import type { PolicyKey } from '../types';

interface FooterProps {
  onOpenPolicy: (key: PolicyKey) => void;
}

const EXPLORE = [...NAV_LINKS.slice(0, 4), { href: '#price', label: 'Pricing' }, ...NAV_LINKS.slice(4)];

export function Footer({ onOpenPolicy }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="dk ft">
      <div className="w">
        <div className="ft__grid">
          <div className="ft__brand">
            <a href="#top" className="ft__logo" aria-label="Aatheia, back to top">
              AATHEIA
            </a>
            <p>Your features. Your preferences. Your personal style direction.</p>
          </div>

          <nav className="ft__col" aria-label="Explore">
            <h2>Explore</h2>
            <ul>
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="ft__col" aria-label="Policies">
            <h2>Policies</h2>
            <ul>
              {FOOTER_POLICY_LINKS.filter((l) => l.key !== 'Contact').map((l) => (
                <li key={l.key}>
                  <button type="button" onClick={() => onOpenPolicy(l.key)}>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ft__col">
            <h2>Contact</h2>
            <ul>
              <li>
                <a href="mailto:support@aatheia.com">
                  <Mail size={14} aria-hidden="true" /> support@aatheia.com
                </a>
              </li>
              <li className="ft__plain">
                <MapPin size={14} aria-hidden="true" /> Mumbai, Maharashtra, India
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy('Contact')}>
                  Contact &amp; support details
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="ft__base">
          <span>© {year} Aatheia. All rights reserved.</span>
          <a href="#top" className="ft__top">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>

        <div aria-hidden="true" className="ft__mark">
          AATHEIA
        </div>
      </div>
    </footer>
  );
}
