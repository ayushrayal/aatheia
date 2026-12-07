/**
 * Display price for the pricing section: an approximate USD conversion of the
 * ₹1,499 price, as requested. This is display only. Checkout, the payment
 * request and order records stay in INR (see types PaymentOrder: currency 'INR',
 * amountPaise 149900) until a USD payment flow is actually configured.
 */
export const DISPLAY_PRICE = {
  symbol: '$',
  amount: '16.16',
  currency: 'USD',
  checkoutNote: 'Approximate conversion. Checkout is charged as ₹1,499 (INR).',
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
