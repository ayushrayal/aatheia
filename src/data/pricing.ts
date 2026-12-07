/**
 * The one price shown everywhere on the site. Every customer-facing price
 * (hero, info strip, pricing, FAQ, quiz checkout) reads from here.
 *
 * Display only: no payment gateway is connected yet. When one is set up it
 * must charge this same amount in USD, so the displayed and charged prices
 * never differ.
 */
export const PRICE = {
  symbol: '$',
  amount: '16.16',
  currency: 'USD',
  /** "$16.16" */
  label: '$16.16',
  /** "$16.16 USD" */
  labelWithCode: '$16.16 USD',
  /** For screen readers: "16.16 US dollars" */
  spoken: '16.16 US dollars',
} as const;

export const PRICING_INLUSIONS = [
  'Personalised digital PDF',
  'Eight styling categories',
  'Practical visual recommendations',
  'One free revision',
  '48-hour delivery after payment and complete submission of answers and photos',
  'No subscription',
];

export const BEFORE_YOU_START_ITEMS = [
  {
    title: 'Your privacy',
    description:
      'Photo uploads stay disabled until Aatheia publishes its verified access, storage, retention and deletion policy.',
  },
  {
    title: 'After you buy',
    description:
      'One free revision is included. The final refund, cancellation and support policies must be available before checkout.',
  },
  {
    title: 'Who we are',
    description:
      'Official business identity and support contacts will be shown here before launch.',
    hasContactAction: true,
  },
];
