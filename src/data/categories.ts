import type { GuideCategory } from '../types';

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: 'hair',
    name: 'Hair',
    visualType: 'image',
    image: '/assets/images/i6.jpg',
    imageAlt: 'Hair preview',
    objectPosition: '0% 30%',
    quote: 'A tapered curl crop: natural curl on top, a tidy outline at the temples.',
    description:
      'Three cuts chosen for your features, with the one you pick shown front, side and back.',
    howToUse: 'Show the views and notes to your stylist.',
  },
  {
    id: 'brows',
    name: 'Brows',
    visualType: 'brow',
    image: '/assets/categories/aatheia_brow_guide.webp',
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
    image: '/assets/images/i7.jpg',
    imageAlt: 'Beard preview',
    objectPosition: '0% 40%',
    quote: 'Keep the cheek line natural. Refine the outline without removing the fullness.',
    description:
      'The finish that gives definition to your face, with cheek, outline and neck views.',
    howToUse: 'Take the outline guide to your barber.',
  },
  {
    id: 'outfits',
    name: 'Outfits',
    visualType: 'gallery',
    gallery: [
      {
        src: '/assets/categories/aatheia_outfit_casual.webp',
        alt: 'Casual outfit direction',
        caption: 'Off duty',
      },
      {
        src: '/assets/categories/aatheia_outfit_work.webp',
        alt: 'Work outfit direction',
        caption: 'Workday',
      },
      {
        src: '/assets/categories/aatheia_outfit_evening.webp',
        alt: 'Evening outfit direction',
        caption: 'After dark',
      },
    ],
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
    visualType: 'swatches',
    swatches: ['#2d4260', '#6f88a6', '#d9cfb8', '#8a5a44'],
    quote: 'Deeper blues near the face, neutrals to build outfits, one accent colour.',
    description: 'A palette selected for you, with combinations you can wear with confidence.',
    howToUse: 'Use it for shirts, knitwear and accessories.',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    visualType: 'accessory',
    gallery: [
      {
        src: '/assets/categories/aatheia_watch.jpg',
        alt: 'Watch styling detail',
      },
      {
        src: '/assets/categories/aatheia_hoops.jpg',
        alt: 'Silver hoop earrings',
      },
      {
        src: '/assets/categories/aatheia_jewellery_detail.png',
        alt: 'Jewellery styling detail',
      },
      {
        src: '/assets/categories/aatheia_eyewear.webp',
        alt: 'Eyewear styling reference',
      },
    ],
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
    visualType: 'routine',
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
