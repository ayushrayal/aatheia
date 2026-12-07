import { FOOTER_POLICY_LINKS } from '../data/policies';
import type { PolicyKey } from '../types';

interface FooterProps {
  onOpenPolicy: (key: PolicyKey) => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="dk">
      <div className="w">
        <div className="fl">
          {FOOTER_POLICY_LINKS.map((link) => (
            <button
              key={link.key}
              type="button"
              className="btn-link btn-link--plain"
              onClick={() => onOpenPolicy(link.key)}
            >
              {link.label}
            </button>
          ))}
        </div>
        <p className="small" style={{ marginTop: 18 }}>
          Aatheia · Mumbai, Maharashtra, India ·{' '}
          <a href="mailto:support@aatheia.com">support@aatheia.com</a>
        </p>
        <div aria-hidden="true" className="fw">
          AATHEIA
        </div>
      </div>
    </footer>
  );
}
