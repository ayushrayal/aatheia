import { guidePage, image } from './assets';
import type { StyleVars, Who } from './types';

/** A picture set inside the sentence; without `src` it shows the colour bands. */
export interface Chip {
  src?: string;
  style?: StyleVars;
}

/** A question: words, one picture, words. */
export interface AskedQuestion {
  before: string;
  chip: Chip;
  after: string;
}

export const ASKED: Record<Who, AskedQuestion[]> = {
  him: [
    {
      before: 'Which haircut ',
      chip: { src: image('male-hair-guide.webp'), style: { width: '300%', left: '-100%', top: '-12%' } },
      after: ' actually suits my face?',
    },
    {
      before: 'Beard ',
      chip: { src: image('male-beard-views.webp'), style: { width: '210%', left: '-108%', top: '-44%' } },
      after: ' or clean-shaven?',
    },
    { before: 'Which colours ', chip: {}, after: ' make me look better?' },
    {
      before: 'Why do I own so much ',
      chip: { src: guidePage('daniel', '22'), style: { width: '250%', left: '-75%', top: '-165%' } },
      after: ' and wear the same three things?',
    },
    {
      before: 'How do I look put together ',
      chip: { src: image('stages/male-04-outfit.webp'), style: { width: '330%', left: '-115%', top: '-18%' } },
      after: ' without overthinking it?',
    },
  ],
  her: [
    {
      before: 'Which haircut ',
      chip: { src: image('woman-5-0.jpeg'), style: { width: '300%', left: '-4%', top: '-30%' } },
      after: ' actually suits my face?',
    },
    { before: 'Which colours ', chip: {}, after: ' make me look better?' },
    {
      before: 'Why is my wardrobe full ',
      chip: { src: image('outfit-work-realism-r2.webp'), style: { width: '125%', left: '-12%', top: '-70%' } },
      after: ' and nothing goes together?',
    },
    {
      before: 'How much do I tidy my brows ',
      chip: { src: image('woman-10-0.jpeg'), style: { width: '200%', left: '-22%', top: '-172%' } },
      after: '?',
    },
    {
      before: 'What jewellery ',
      chip: { src: guidePage('cleo', '29'), style: { width: '330%', left: '-20%', top: '-160%' } },
      after: ' do I wear every day?',
    },
  ],
};
