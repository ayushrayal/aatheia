import type { GuideBookId, Note, Who } from './types';

export const INCLUDED: Note[] = [
  { title: 'Hair', text: 'Three directions, with words for your stylist' },
  { title: 'Brows', text: 'What to tidy and what to leave' },
  { title: 'Beard', text: 'If you want it, edge by edge' },
  { title: 'Outfits', text: 'Casual, work, evening and gym' },
  { title: 'Colours', text: 'Your palette and how to pair it' },
  { title: 'Accessories', text: 'Glasses, watches, jewellery' },
  { title: 'Skin', text: 'A short daily routine' },
  { title: 'Fragrance', text: 'A shortlist and how to test it' },
];

/** Guide pages fanned out beside the price, back to front. */
export const FAN_PAGES: Record<Who, { book: GuideBookId; pages: string[] }> = {
  him: { book: 'daniel', pages: ['27', '10', '21', '05', '01'] },
  her: { book: 'cleo', pages: ['29', '11', '16', '05', '01'] },
};
