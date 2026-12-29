import type { PolicyKey } from '../../types';

/** Answer text; an object is a link that opens one of the policies. */
export type FaqText = string | { policy: PolicyKey; label: string };

export interface Faq {
  question: string;
  answer: FaqText[];
}

export const FAQS: Faq[] = [
  {
    question: 'What if I don’t like what you suggest?',
    answer: [
      'Tell us which parts, and what you were hoping for. One free revision, based on your original answers and photos, is included. If you would rather have a refund, email us. You don’t need a revision first and you don’t need a reason.',
    ],
  },
  {
    question: 'Do I have to buy a whole new wardrobe?',
    answer: [
      'No. You can use the fit and colour notes with clothes you already own, then decide which additions are worth making. The guide doesn’t push products or procedures.',
    ],
  },
  {
    question: 'What happens to my photos?',
    answer: [
      'They’re used with your answers to prepare your guide and to support you with it. We don’t sell your personal data or share it for advertising. The guide uses AI-assisted processing, and AI providers have their own terms, which our ',
      { policy: 'Privacy', label: 'privacy notice' },
      ' explains. You can email us to have your photos, answers and guide deleted.',
    ],
  },
  {
    question: 'Isn’t this just a filter?',
    answer: [
      'A filter changes the photo. The guide covers what you can change in real life: a cut to discuss with your barber, clothes that fit comfortably, colours that work together. It explains each choice and how to use it.',
    ],
  },
  {
    question: 'How accurate can it be from photos?',
    answer: [
      'It has limits. Lighting, camera angles and the details you share all affect the suggestions, and AI can make mistakes. The guide gives its reasons so you can judge them in real life. If it misses something important, tell us and we’ll review it with you.',
    ],
  },
  {
    question: 'Will it make me feel bad about how I look?',
    answer: [
      'It isn’t a list of flaws. There are no attractiveness scores and no pressure to change your features. Try what you like and leave out the rest.',
    ],
  },
  {
    question: 'Will it work for my skin tone, hair and size?',
    answer: [
      'It starts from your own features, hair texture, preferences and daily life, not one beauty standard. The service is for adults aged 18 or over.',
    ],
  },
  {
    question: 'When exactly do the 48 hours start?',
    answer: [
      'When both your payment and all required answers and usable photos are in. Payment alone doesn’t start it. If a photo doesn’t show what we need, we’ll tell you what to retake. If we miss the 48 hours, you can keep waiting or have a full refund.',
    ],
  },
];
