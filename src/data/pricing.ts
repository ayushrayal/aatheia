/**
 * The one price shown everywhere on the site: the landing page and the quiz
 * checkout both read it from here, so they can never disagree.
 *
 * ₹1,999 is what the live checkout charges in India, tax included (checked on
 * 29 December 2026), and the amount in the order contract in types/index.ts.
 *
 * Display only: no payment gateway is connected in this project yet. Change
 * this together with the amount the gateway charges, and update the meta
 * description in index.html.
 */
export const PRICE = {
  currency: 'INR',
  /** "₹1,999" */
  label: '₹1,999',
} as const;
