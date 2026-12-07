import type { GuideCategory } from '../types';

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: 'hair',
    name: 'Hair',
    visualType: 'carousel',
    // One supplied image holds the front, side and back views; each card shows one third.
    slides: [
      {
        src: '/assets/inside/hair-front-side-back.webp',
        alt: 'Tapered curl crop, front view',
        caption: 'Front',
        objectPosition: '0% 50%',
      },
      {
        src: '/assets/inside/hair-front-side-back.webp',
        alt: 'Tapered curl crop, side view',
        caption: 'Side',
        objectPosition: '50% 50%',
      },
      {
        src: '/assets/inside/hair-front-side-back.webp',
        alt: 'Tapered curl crop, back view',
        caption: 'Back',
        objectPosition: '100% 50%',
      },
    ],
    carouselRatio: '1 / 1',
    carouselWidth: '64%',
    quote: 'A tapered curl crop: natural curl on top, a tidy outline at the temples.',
    description:
      'Three cuts chosen for your features, with the one you pick shown front, side and back.',
    howToUse: 'Show the views and notes to your stylist.',
  },
  {
    id: 'brows',
    name: 'Brows',
    visualType: 'brow',
    image: '/assets/inside/brow-guide.webp',
    imageAlt: 'Annotated natural brow shape guide from the original Aatheia sample',
    quote:
      'Preserve the natural shape and tapered tails. Keep the soft fronts and gentle rise.',
    description:
      'A subtle shape. A striking difference. Your eyes deserve a personalised shaping guide that defines your brows while keeping their natural character.',
    howToUse:
      'Check only a few clearly isolated strays with a professional. Avoid thinning, reshaping, shortening tails or forcing symmetry.',
  },
  {
    id: 'beard',
    name: 'Beard',
    visualType: 'image',
    image: '/assets/inside/beard-views.webp',
    imageAlt: 'Beard outline shown from the side and from below the jaw',
    objectPosition: '50% 40%',
    aspect: '2 / 1',
    quote: 'Keep the cheek line natural. Refine the outline without removing the fullness.',
    description:
      'The finish that gives definition to your face, with cheek, outline and neck views.',
    howToUse: 'Take the outline guide to your barber.',
  },
  {
    id: 'outfits',
    name: 'Outfits',
    visualType: 'carousel',
    slides: [
      {
        src: '/assets/inside/outfit-off-duty.webp',
        alt: 'Casual outfit direction',
        caption: 'Off duty',
        objectPosition: '50% 20%',
      },
      {
        src: '/assets/inside/outfit-workday.webp',
        alt: 'Work outfit direction',
        caption: 'Workday',
        objectPosition: '50% 20%',
      },
      {
        src: '/assets/inside/outfit-after-dark.webp',
        alt: 'Evening outfit direction',
        caption: 'After dark',
        objectPosition: '50% 20%',
      },
    ],
    carouselRatio: '2 / 3',
    carouselWidth: '54%',
    quote:
      'Off duty. Not an afterthought. Walk in looking considered. Make an entrance. Your way.',
    description:
      'Your finest version. For every occasion. Three variations for each occasion, with a considered mix of cuts, fabrics and colours shaped around your skin tone, preferences and everyday life.',
    howToUse:
      'Use the casual, work and evening directions as a starting point. Restyle what you own, or shop with a clear plan.',
  },
  {
    id: 'colours',
    name: 'Colours',
    visualType: 'palette',
    swatches: ['#2d4260', '#6f88a6', '#d9cfb8', '#8a5a44'],
    // Combinations use only the palette above; captions follow the example
    // recommendation (deeper blues near the face, neutrals, one accent).
    palettes: [
      {
        caption: 'Your palette',
        bands: [{ color: '#2d4260' }, { color: '#6f88a6' }, { color: '#d9cfb8' }, { color: '#8a5a44' }],
      },
      {
        caption: 'Near the face',
        bands: [{ color: '#2d4260', weight: 3 }, { color: '#6f88a6', weight: 2 }],
      },
      {
        caption: 'Building outfits',
        bands: [{ color: '#d9cfb8', weight: 3 }, { color: '#6f88a6', weight: 2 }, { color: '#2d4260', weight: 2 }],
      },
      {
        caption: 'One accent',
        bands: [{ color: '#d9cfb8', weight: 3 }, { color: '#2d4260', weight: 2 }, { color: '#8a5a44', weight: 1 }],
      },
    ],
    quote: 'Deeper blues near the face, neutrals to build outfits, one accent colour.',
    description: 'A palette selected for you, with combinations you can wear with confidence.',
    howToUse: 'Use it for shirts, knitwear and accessories.',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    visualType: 'carousel',
    // One large image at a time (same four images as before).
    slides: [
      {
        src: '/assets/inside/accessory-watch.webp',
        alt: 'Watch styling detail',
        caption: 'Watches',
        objectPosition: '70% 50%',
      },
      {
        src: '/assets/inside/accessory-hoops.webp',
        alt: 'Silver hoop earrings',
        caption: 'Earrings',
        fit: 'contain',
      },
      {
        src: '/assets/inside/accessory-jewellery.webp',
        alt: 'Jewellery styling detail',
        caption: 'Jewellery',
        objectPosition: '50% 30%',
      },
      {
        src: '/assets/inside/accessory-eyewear.webp',
        alt: 'Eyewear styling reference',
        caption: 'Eyewear',
        objectPosition: '50% 32%',
      },
    ],
    carouselRatio: '5 / 4',
    carouselWidth: '100%',
    quote:
      'The smallest details. The strongest impression. Choose shapes, finishes and proportions that bring the whole look together.',
    description:
      'Eyewear, watches and jewellery that bring your whole look together. Discover the shapes, finishes and proportions that make the difference.',
    howToUse:
      'Use the guide to compare watch details, jewellery and eyewear that frames your features.',
  },
  {
    id: 'skin',
    name: 'Skin',
    visualType: 'skin',
    image: '/assets/inside/skin-routine.webp',
    imageAlt: 'Applying moisturiser as part of a simple skincare routine',
    objectPosition: '50% 28%',
    routineRows: [
      { label: 'Morning', value: 'Cleanse · Moisturise · Protect' },
      { label: 'Evening', value: 'Cleanse · Treat · Moisturise' },
      { label: 'Weekly', value: 'Optional extras' },
    ],
    quote: 'A simple routine: what to use, when, and how it fits into your day.',
    description: 'A personalised routine that makes caring for your skin simple.',
    howToUse: 'Follow it and adjust with your own products.',
  },
  {
    id: 'fragrance',
    name: 'Fragrance',
    visualType: 'fragrance',
    image: '/assets/categories/aatheia_fragrance.webp',
    imageAlt: 'Fragrance bottles with citrus and soft woods',
    scentPills: ['Everyday', 'Evening', 'Signature'],
    fragranceStates: [
      {
        id: 'everyday',
        label: 'Everyday',
        category: 'Citrus · Soft woods',
        heading: ['Fresh. Understated.', 'Easy to wear.'],
        whyItFits:
          'A direction to explore if you prefer clean, lighter scents over sweetness or spice.',
        whenToWear: 'Everyday plans, daytime and close settings. Keep application light.',
        impression: 'Quiet polish, without making fragrance the centre of attention.',
      },
      {
        id: 'evening',
        label: 'Evening',
        category: 'Amber · Warm woods',
        heading: ['Warm. Expressive.', 'A little more presence.'],
        whyItFits:
          'A direction to explore if you enjoy warmer, deeper scents and a richer finish.',
        whenToWear: 'Dinners, celebrations and evenings out. Adjust the amount to the setting.',
        impression: 'An inviting, considered finish to your evening look.',
      },
      {
        id: 'signature',
        label: 'Signature',
        category: 'Your taste · Your routine',
        heading: ['Distinctly yours.', 'Not just a trend.'],
        whyItFits:
          'Your favourite notes, dislikes and preferred strength shape the shortlist.',
        whenToWear:
          'The occasions that matter to you, from everyday wear to something special.',
        impression:
          'A scent that feels like part of your style, rather than an accessory you have to perform.',
      },
    ],
    fragranceNote: 'Example directions. Your shortlist starts with your preferences.',
    scentHeadline: 'Fresh. Understated.\nEasy to wear.',
    scentNotes: 'Citrus · soft woods',
    scentSubtext: 'Why it fits · When to wear it · The impression',
    quote:
      'Fresh. Understated. Easy to wear. Explore clean, lighter scents over sweetness or spice.',
    description:
      'Find your scent. Leave your signature. A fragrance shortlist shaped around your taste, lifestyle and the impression you want to make. Know what to try, why it fits and when to wear it.',
    howToUse:
      'Everyday plans, daytime and close settings: keep application light. Aim for quiet polish without making fragrance the centre of attention. Sample it, wear it and see how it develops.',
  },
];
