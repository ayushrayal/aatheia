import type { GuideBookId, Who } from './types';

export interface GuideSpread {
  /** The cover has no left page. */
  left: string | null;
  right: string;
  title: string;
  text: string;
}

export interface SampleGuide {
  book: GuideBookId;
  spreads: GuideSpread[];
}

const spread = (left: string | null, right: string, title: string, text: string): GuideSpread => ({
  left,
  right,
  title,
  text,
});

export const SAMPLE_GUIDES: Record<Who, SampleGuide> = {
  him: {
    book: 'daniel',
    spreads: [
      spread(null, '01', 'The cover', 'Every guide gets its own title. This one is about colour and texture.'),
      spread(
        '05',
        '06',
        'Two of three haircuts',
        'Front, side and back. “What to ask for” is written so you can read it out loud to your barber.'
      ),
      spread(
        '08',
        '10',
        'Shave, stubble, and colour',
        'How to finish each edge, then six shades that work and which to put next to which.'
      ),
      spread(
        '11',
        '12',
        'Weekend outfits',
        'Each look says what to wear, how it should fit and where it works. Down to the hem.'
      ),
      spread(
        '21',
        '22',
        'Sharper outfits',
        'A blazer for the days that need one, and an overshirt for the days that don’t.'
      ),
      spread(
        '24',
        '26',
        'Evening outfits',
        'Richer colour, same rules. The fit notes tell you what to check in the fitting room.'
      ),
      spread(
        '27',
        '30',
        'The last details',
        'A watch, a bracelet, a ring. Then scents to sample, and how to test them before you spend.'
      ),
    ],
  },
  her: {
    book: 'cleo',
    spreads: [
      spread(null, '01', 'The cover', 'Every guide opens on its own cover, with looks made for the person inside.'),
      spread(
        '05',
        '07',
        'Two of three haircuts',
        'Mapped from the front, side and back. The numbers on the photos match the notes below.'
      ),
      spread(
        '09',
        '10',
        'A bolder cut, and brows',
        'One shorter option to consider. Then exactly which brow hairs to touch and which to leave.'
      ),
      spread('11', '12', 'Colour, then work', 'Six shades taken from her looks, and a tailored suit in one of them.'),
      spread('16', '19', 'Evening and weekend', 'Each look says what to wear, how it should fit and where it works.'),
      spread(
        '26',
        '28',
        'Slow days, and eyewear',
        'An outfit for a day at home that might become lunch. Then frames, checked at the bridge, arms and lens.'
      ),
      spread(
        '29',
        '31',
        'The last details',
        'Jewellery kept light, then scents to sample and how to test them before you spend.'
      ),
    ],
  },
};
