/**
 * The one price shown everywhere on the site: the landing page and the quiz
 * checkout both read it from here, so they can never disagree.
 *
 * ₹1,499 is the price in the client-approved Version 2 design and the amount
 * in the Razorpay order contract (149900 paise, see types/index.ts).
 *
 * Display only: no payment gateway is connected in this project yet. Change
 * this together with the amount the gateway charges, and update the meta
 * description in index.html.
 */
export const PRICE = {
  currency: 'INR',
  /** "₹1,499" */
  label: '₹1,499',
} as const;
