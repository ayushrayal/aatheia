import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { FOOTER_POLICY_LINKS, POLICY_DOCUMENTS } from '../data/policies';
import type { PolicyKey } from '../types';

interface PolicyModalProps {
  activePolicy: PolicyKey | null;
  onClose: () => void;
  /** Switch to another policy without closing. */
  onSelect?: (key: PolicyKey) => void;
}

const HEADING_PATTERN =
  /^Updated |^Who is responsible$|^Information the website uses$|^Why information is used$|^AI and service providers$|^Storage and retention$|^Your requests$|^Security and additional uses$|^Adults and updates$|^Cancellation and refunds$|^When work has begun$|^One free revision$|^How to request help$|^About these terms$|^The report$|^Styling guidance$|^Your use of the site$|^Delivery and revision$|^Your content and report$|^Rights and changes$|^A digital product$|^When delivery is due$|^Receiving your guide$|^Delays and corrections$|^Current website storage$|^Your controls$|^Payments and optional tracking$|^Questions$/;

export function PolicyModal({ activePolicy, onClose, onSelect }: PolicyModalProps) {
  useEffect(() => {
    if (!activePolicy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.documentElement.style.overflow = '';
    };
  }, [activePolicy, onClose]);

  // Keep the active tab in view (scrolls the tab row only, never the page).
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!row || !tab) return;
    const left = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
  }, [activePolicy]);

  if (!activePolicy) return null;

  const doc = POLICY_DOCUMENTS[activePolicy];
  const lines = doc.content.split('\n').filter((line) => line.trim().length > 0);

  return (
    <div
      className="policy-backdrop"
      role="presentation"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        aria-labelledby="policy-modal-title"
        aria-modal="true"
        className="policy-dialog"
        role="dialog"
      >
        <div className="policy-head">
          <h3 id="policy-modal-title">{doc.title}</h3>
          <button
            type="button"
            aria-label="Close"
            className="btn-icon"
            onClick={onClose}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        {onSelect && (
          <div className="policy-tabs" role="tablist" aria-label="Policies" ref={tabsRef}>
            {FOOTER_POLICY_LINKS.map((link) => (
              <button
                key={link.key}
                type="button"
                role="tab"
                aria-selected={link.key === activePolicy}
                className={link.key === activePolicy ? 'is-on' : undefined}
                onClick={() => onSelect(link.key)}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}

        {/* Focusable so the text can be scrolled with the keyboard */}
        <div
          className="policy-body"
          key={activePolicy}
          tabIndex={0}
          role="region"
          aria-labelledby="policy-modal-title"
        >
          {lines.map((line, idx) =>
            HEADING_PATTERN.test(line) ? (
              <h4 key={idx}>{line}</h4>
            ) : (
              <p key={idx}>{line}</p>
            )
          )}
        </div>

        <div className="policy-foot">
          <button type="button" className="btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
