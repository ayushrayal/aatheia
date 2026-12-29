import type { PolicyKey } from '../../types';

export const SECTION_LINKS = [
  { href: '#guide', label: 'Open the guide' },
  { href: '#parts', label: 'What’s inside' },
  { href: '#send', label: 'How it works' },
  { href: '#price', label: 'Price' },
  { href: '#faq', label: 'Questions' },
];

export const FOOTER_POLICIES: Array<{ key: PolicyKey; label: string }> = [
  { key: 'Terms', label: 'Terms' },
  { key: 'Privacy', label: 'Privacy' },
  { key: 'Refunds', label: 'Refunds and revisions' },
  { key: 'Delivery', label: 'Digital delivery' },
  { key: 'Contact', label: 'Contact' },
  { key: 'Cookies', label: 'Cookies' },
];

export const SUPPORT_EMAIL = 'support@aatheia.com';
