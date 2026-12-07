import type { ProcessStep } from '../types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Take the style quiz',
    description: 'Ten quick questions.',
    duration: '≈ 3 min',
  },
  {
    number: '02',
    title: 'Share your photos',
    description: 'Simple, guided instructions.',
    duration: '≈ 5 min',
  },
  {
    number: '03',
    title: 'We prepare your guide',
    description: 'Built around your answers and photos.',
    duration: 'Within 48 hrs*',
  },
  {
    number: '04',
    title: 'Receive your guide',
    description: 'Your personalised digital PDF, ready to use.',
    duration: 'Yours to keep',
  },
];

export const PERSONALISATION_INPUTS = [
  'Face shape',
  'Hair texture',
  'Skin tone and colouring',
  'Proportions and fit',
  'Personal preferences',
  'Budget and routine',
  'Lifestyle',
];

export const PERSONALISATION_OUTPUTS = [
  { num: '01', label: 'Hair, brows and beard' },
  { num: '02', label: 'Outfits and colours' },
  { num: '03', label: 'Accessories' },
  { num: '04', label: 'Skin and fragrance' },
];

export const APPROACH_PILLARS = [
  {
    title: 'Personal profile',
    description: 'Quiz answers, preferences and lifestyle shape the starting direction.',
  },
  {
    title: 'Visual guidance',
    description: 'Clear examples help translate recommendations into real-world choices.',
  },
  {
    title: 'Practical next steps',
    description:
      'Each chapter should explain what to do next, from a stylist visit to wardrobe decisions.',
  },
];
