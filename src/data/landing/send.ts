import { PRICE } from '../pricing';
import { image } from './assets';
import type { Note, StyleVars, Who } from './types';

export interface ExampleShot {
  src: string;
  alt: string;
  caption: string;
  /** Part of a contact sheet to show; without it the whole photo is used. */
  crop?: StyleVars;
  /** Full-length photos use a taller, narrower frame. */
  body?: boolean;
}

const WRIST_CROP: StyleVars = { '--x0': 0.18, '--x1': 0.81, '--y0': 0.081, '--y1': 0.919 };

function shots(who: 'man' | 'woman', crops: Record<'face' | 'left' | 'front' | 'side', StyleVars>): ExampleShot[] {
  const sheet = image(`capture-${who}-guide-v1.png`);
  return [
    { src: sheet, crop: crops.face, alt: 'Example: face from the front', caption: 'Face, hairline to chin' },
    {
      src: sheet,
      crop: { ...crops.left, transform: 'scaleX(-1)' },
      alt: 'Example: left profile',
      caption: 'Left profile, ear visible',
    },
    { src: image(`capture-${who}-right-profile-v1.jpg`), alt: 'Example: right profile', caption: 'Right profile' },
    {
      src: image(`capture-${who}-hair-rear-v1.jpg`),
      alt: 'Example: hair from behind',
      caption: 'Hair and crown, from behind',
    },
    { src: sheet, crop: crops.front, alt: 'Example: full body from the front', caption: 'Full body', body: true },
    { src: sheet, crop: crops.side, alt: 'Example: full body from the side', caption: 'From the side', body: true },
    {
      src: image(`capture-${who}-wrist-hand-v2.jpg`),
      crop: WRIST_CROP,
      alt: 'Example: inner wrist in daylight',
      caption: 'Wrist in daylight, for undertone',
    },
  ];
}

export const EXAMPLE_SHOTS: Record<Who, ExampleShot[]> = {
  him: shots('man', {
    face: { '--x0': 0.077, '--x1': 0.42, '--y0': 0, '--y1': 0.4635 },
    left: { '--x0': 0.57, '--x1': 0.913, '--y0': 0, '--y1': 0.4635 },
    front: { '--x0': 0.119, '--x1': 0.381, '--y0': 0.469, '--y1': 0.998 },
    side: { '--x0': 0.614, '--x1': 0.876, '--y0': 0.469, '--y1': 0.998 },
  }),
  her: shots('woman', {
    face: { '--x0': 0.01, '--x1': 0.49, '--y0': 0, '--y1': 0.4255 },
    left: { '--x0': 0.512, '--x1': 0.992, '--y0': 0, '--y1': 0.4255 },
    front: { '--x0': 0.06, '--x1': 0.44, '--y0': 0.44, '--y1': 0.9437 },
    side: { '--x0': 0.55, '--x1': 0.93, '--y0': 0.44, '--y1': 0.9437 },
  }),
};

export const DELIVERY_STEPS: Note[] = [
  { title: 'Answer first', text: 'Your style, routine and preferences. Stop and come back whenever you like.' },
  { title: 'Pay once', text: `${PRICE.label}. No subscription and nothing to cancel later.` },
  { title: 'Add your photos', text: 'Upload the seven shots and finish the last few answers.' },
  { title: 'We make it', text: 'Your 48 hours start when payment, answers and usable photos are all in.' },
  {
    title: 'Open your guide',
    text: 'A PDF in your email. If something doesn’t feel like you, one revision is free.',
  },
];
