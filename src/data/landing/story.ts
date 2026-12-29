import type { GuideBookId, Who } from './types';

export interface StoryStep {
  /** Label on the step bar. */
  step: string;
  title: string;
  text: string;
  /** The guide line quoted beside the page. */
  quote?: { title: string; text: string; page: number };
}

export interface Story {
  book: GuideBookId;
  /** Guide pages the travelling card turns through. */
  cards: string[];
  /** Points on the photo (x, y as 0–1) the line starts from: hair, beard, … Index 0 is unused. */
  spots: Array<[number, number]>;
  steps: StoryStep[];
}

export const STORY: Record<Who, Story> = {
  him: {
    book: 'daniel',
    cards: ['01', '05', '08', '27', '21'],
    spots: [
      [0, 0],
      [0.53, 0.075],
      [0.522, 0.2],
      [0.528, 0.135],
      [0.56, 0.47],
    ],
    steps: [
      {
        step: 'Before',
        title: 'That was the fast version',
        text: 'Keep scrolling for the slow one. His face and body stay exactly as they are.',
      },
      {
        step: 'Hair',
        title: 'First, the haircut',
        text: 'Tidier at the sides, his own curl kept on top. He didn’t have to explain it with his hands. The page did.',
        quote: { title: 'What to ask for', text: 'Ask for a short broken fringe with point-cut ends.', page: 5 },
      },
      {
        step: 'Beard',
        title: 'Then the beard',
        text: 'A little growth and a clean edge. The cheek line stays where it grows.',
        quote: { title: 'Short stubble', text: 'Use about 1 mm to start, following the real coverage.', page: 8 },
      },
      {
        step: 'Detail',
        title: 'Then one detail',
        text: 'Frames that sit well on his face. One good detail does more than three.',
        quote: {
          title: 'Smartwatch',
          text: 'Try a matte band. The case should not hang beyond the edges of the wrist.',
          page: 27,
        },
      },
      {
        step: 'Clothes',
        title: 'Then the clothes',
        text: 'A soft blue knit over an open white collar. Colour near the face, an easy fit everywhere else.',
        quote: {
          title: 'How it should fit',
          text: 'Keep a clean shoulder and the jacket sleeve at the wrist.',
          page: 21,
        },
      },
      {
        step: 'After',
        title: 'Same person',
        text: 'Four decisions, all of them within reach. He just needed someone to say which ones.',
      },
    ],
  },
  her: {
    book: 'cleo',
    cards: ['01', '05', '28', '12', '29'],
    spots: [
      [0, 0],
      [0.66, 0.24],
      [0.603, 0.2],
      [0.66, 0.5],
      [0.565, 0.345],
    ],
    steps: [
      {
        step: 'Before',
        title: 'That was the fast version',
        text: 'Keep scrolling for the slow one. Her face and body stay exactly as they are.',
      },
      {
        step: 'Hair',
        title: 'First, the hair',
        text: 'Her length stays. The shape around her face does the work, and the page shows her stylist where.',
        quote: {
          title: 'Front line',
          text: 'Set the part at your natural break. Start the face pieces below the chin so they tuck.',
          page: 5,
        },
      },
      {
        step: 'Frames',
        title: 'Then the frames',
        text: 'Slim, dark and in proportion to her face.',
        quote: { title: 'Bridge', text: 'Choose the pair that stays put without touching your cheeks.', page: 28 },
      },
      {
        step: 'Clothes',
        title: 'Then the clothes',
        text: 'White linen, a clean neckline and a belt to mark the waist.',
        quote: {
          title: 'How it should fit',
          text: 'Buy the unpadded jacket for your shoulders: button it and reach forward without a crease across the back.',
          page: 12,
        },
      },
      {
        step: 'Detail',
        title: 'Then the finish',
        text: 'A little gold at the ear and neck. Finished, not dressed up.',
        quote: {
          title: 'Neck',
          text: 'Try a fine, adjustable chain that sits inside a V or open square neck.',
          page: 29,
        },
      },
      {
        step: 'After',
        title: 'Same person',
        text: 'Four decisions, all of them within reach. She just needed someone to say which ones.',
      },
    ],
  },
};
