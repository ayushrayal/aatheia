import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    shortLabel: 'For',
    title: 'Who is this style guide for?',
    hint: 'Choose the option that best describes the person the guide is for.',
    type: 'text',
    options: ['Men', 'Women', 'Prefer to specify later'],
  },
  {
    id: 2,
    shortLabel: 'Focus',
    title: 'What would you most like help with?',
    hint: 'Choose the area you want to improve most right now.',
    type: 'text',
    options: [
      'Hair and haircut direction',
      'Brows and grooming',
      'Clothing and outfits',
      'My overall appearance',
    ],
  },
  {
    id: 3,
    shortLabel: 'Current style',
    title: 'How would you describe your current style?',
    hint: 'Choose the description that feels closest to how you dress today.',
    type: 'text',
    options: [
      'Minimal and simple',
      'Classic and timeless',
      'Casual and relaxed',
      'Experimental and expressive',
      'Still finding my style',
    ],
  },
  {
    id: 4,
    shortLabel: 'Style direction',
    title: 'Which style direction appeals to you most?',
    hint: 'Choose the visual direction you would most enjoy wearing.',
    type: 'img',
    options: [
      { label: 'Clean and understated', imageSrc: '/assets/images/i1.jpg' },
      { label: 'Smart and polished', imageSrc: '/assets/images/i2.jpg' },
      { label: 'Bold and expressive', imageSrc: '/assets/images/i4.jpg' },
      { label: 'Relaxed and natural', imageSrc: '/assets/images/i3.jpg' },
    ],
  },
  {
    id: 5,
    shortLabel: 'Lifestyle',
    title: 'What does your everyday life look like?',
    hint: 'Your guide should work with your real routine.',
    type: 'text',
    options: [
      'Office or professional',
      'College or university',
      'Business or self-employed',
      'A mix of different settings',
    ],
  },
  {
    id: 6,
    shortLabel: 'Occasions',
    title: 'What do you usually need outfits for?',
    hint: 'Choose the situations you want your wardrobe to work for most.',
    type: 'text',
    options: [
      'Everyday wear',
      'Work and professional settings',
      'Social occasions and events',
      'A balanced wardrobe for everything',
    ],
  },
  {
    id: 7,
    shortLabel: 'Colour preference',
    title: 'Which colour direction do you naturally prefer?',
    hint: 'This is about personal preference, not your colour analysis. Choose the palette you are drawn to.',
    type: 'sw',
    options: [
      { label: 'Neutrals', colors: ['#d9cfb8', '#8b8070', '#2c2a27', '#efe7d6'] },
      { label: 'Cool tones', colors: ['#2d4260', '#6f88a6', '#b9c7d8', '#e8eef5'] },
      { label: 'Earthy tones', colors: ['#8a5a44', '#b98b5e', '#6f7f5c', '#e3d3b8'] },
      { label: 'Deep and bold', colors: ['#1b2b45', '#5a1f2b', '#0f3d33', '#c9a227'] },
      { label: 'Soft and light', colors: ['#f3d9d2', '#d8e2d0', '#dcd6ec', '#fbf3e4'] },
    ],
  },
  {
    id: 8,
    shortLabel: 'Main frustration',
    title: 'What is your biggest styling frustration?',
    hint: 'What do you find hardest to get right at the moment?',
    type: 'text',
    options: [
      'Finding clothes that fit well',
      'Knowing which colours suit me',
      'Choosing the right haircut or grooming',
      'Putting complete outfits together',
      'Knowing what suits me overall',
    ],
  },
  {
    id: 9,
    shortLabel: 'Routine',
    title: 'How much time do you like spending on your appearance?',
    hint: 'We’ll keep your recommendations realistic for your day-to-day routine.',
    type: 'text',
    options: [
      'As little as possible',
      'A few minutes each day',
      'I enjoy a more detailed routine',
      'It depends on the occasion',
    ],
  },
  {
    id: 10,
    shortLabel: 'Personal impression',
    title: 'What would you like your style to communicate?',
    hint: 'Choose the impression you would like your look to express.',
    type: 'text',
    options: [
      'Confident and self-assured',
      'Refined and sophisticated',
      'Relaxed and approachable',
      'Creative and individual',
      'Professional and considered',
    ],
  },
];

export const PHOTO_GUIDELINES = [
  {
    label: '01 · Front-facing',
    instruction: 'Face visible, camera at eye level, natural light, neutral expression.',
  },
  {
    label: '02 · Side profile',
    instruction: 'Show your natural hairline, hairstyle and side profile clearly.',
  },
  {
    label: '03 · Full length',
    instruction:
      'Stand naturally in simple, well-fitting clothes so proportions and fit are visible.',
  },
  {
    label: 'Optional · Detail',
    instruction:
      'Add a close-up of hair, beard or brows if you want focused grooming guidance.',
  },
];
