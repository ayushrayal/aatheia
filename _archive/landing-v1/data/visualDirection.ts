import type { EditorialItem } from '../types';

/*
 * "A closer look" cards. Titles are the section's original captions (without
 * the old numbering); each supporting line is taken verbatim from the matching
 * chapter in "What's inside" (data/categories.ts).
 */
export const VISUAL_DIRECTION_ITEMS: EditorialItem[] = [
  {
    id: 'hair-features',
    src: '/assets/visual-direction/editorial-01.webp',
    alt: 'Editorial portrait showing a natural hairstyle and profile',
    title: 'Hair & personal features',
    text: 'Three cuts chosen for your features, with the one you pick shown front, side and back.',
  },
  {
    id: 'workwear',
    src: '/assets/visual-direction/editorial-02.webp',
    alt: 'Polished workwear styling',
    title: 'Everyday and workwear',
    text: 'Use the casual, work and evening directions as a starting point. Restyle what you own, or shop with a clear plan.',
  },
  {
    id: 'skin-grooming',
    src: '/assets/visual-direction/editorial-03.webp',
    alt: 'Skincare routine editorial',
    title: 'Skin and grooming',
    text: 'A personalised routine that makes caring for your skin simple.',
  },
  {
    id: 'fragrance',
    src: '/assets/visual-direction/editorial-04.webp',
    alt: 'Fragrance styling editorial',
    title: 'Fragrance',
    text: 'A fragrance shortlist shaped around your taste, lifestyle and the impression you want to make.',
  },
  {
    id: 'accessories',
    src: '/assets/visual-direction/editorial-05.webp',
    alt: 'Jewellery and accessory styling',
    title: 'Accessories',
    text: 'Eyewear, watches and jewellery that bring your whole look together.',
  },
];
