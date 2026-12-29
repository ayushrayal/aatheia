import type { FaqItem, FaqTopic } from '../types';
import { PRICE } from './pricing';

export const FAQ_TOPICS: FaqTopic[] = ['General', 'The analysis', 'Your guide', 'Privacy', 'Support'];

export const FAQ_ITEMS: FaqItem[] = [
  {
    topic: 'General',
    question: 'What is Aatheia’s styling service?',
    answer:
      'Aatheia brings your style preferences, submitted photos and everyday needs together in one personalised digital PDF, with visual direction and practical guidance.',
  },
  {
    topic: 'General',
    question: 'Who is this for?',
    answer:
      'It is for people who want clearer, more considered choices around hair, grooming, clothing, colours and finishing details. The quiz helps shape the direction around your preferences and lifestyle.',
  },
  {
    topic: 'Your guide',
    question: 'What exactly will I receive?',
    answer:
      'A personalised PDF covering hair, brows, beard, outfits, colours, accessories, skin and fragrance, with visual references and practical instructions.',
  },
  {
    topic: 'General',
    question: 'How does the process work?',
    answer:
      'Complete the style quiz, submit the requested photos, and complete payment. Aatheia then prepares your guide and delivers it as a digital PDF.',
  },
  {
    topic: 'Your guide',
    question: 'How long will it take to receive my guide?',
    answer:
      'The stated delivery time is within 48 hours after successful payment and complete submission of your answers and photos.',
  },
  {
    topic: 'The analysis',
    question: 'What photos do I need to submit?',
    answer:
      'A clear front-facing photo, a side-profile photo and a full-length photo. An optional close-up of your hair, beard or brows can help when you want focused grooming guidance.',
  },
  {
    topic: 'The analysis',
    question: 'How often do I need to submit photos?',
    answer:
      'Photos are part of the initial guide submission. If additional views are needed to clarify a recommendation, you will be told what is required.',
  },
  {
    topic: 'The analysis',
    question: 'What makes this different from beauty apps or filters?',
    answer:
      'The guide is shaped around your own features, preferences, proportions, routine and lifestyle. It focuses on practical choices for real life, rather than a temporary filter or edited image.',
  },
  {
    topic: 'Your guide',
    question: 'Can I request a revision?',
    answer:
      'Yes. One free revision is included. The exact revision request process should be confirmed in the published service terms.',
  },
  {
    topic: 'General',
    question: 'Is this a one-time purchase or a subscription?',
    answer: `It is a one-time payment of ${PRICE.labelWithCode}. There is no subscription.`,
  },
  {
    topic: 'The analysis',
    question: 'Can I get useful style guidance without surgery?',
    answer:
      'Yes. The guide focuses on everyday choices such as hair, grooming, clothing fit and colour, working with your existing features and preferences rather than recommending procedures. Individual results depend on the choices you make.',
  },
  {
    topic: 'Privacy',
    question: 'How is my personal data handled?',
    answer:
      'Before photo uploads are enabled, Aatheia must publish verified details on who can access your answers and photos, where they are stored, how long they are retained and how deletion can be requested. This website prototype does not collect or store photos.',
  },
  {
    topic: 'Support',
    question: 'What is the refund or cancellation policy?',
    answer:
      'Please review Aatheia’s published refund and cancellation policy before purchasing. The final policy needs to explain eligibility and how digital delivery affects refunds.',
  },
  {
    topic: 'Your guide',
    question: 'Can I see an example before I buy?',
    answer:
      'Yes. Open Mira’s Style Reading in the sample section to explore the illustrative guide. It is a fictional sample, not a real customer report or a promised result.',
  },
  {
    topic: 'Support',
    question: 'How can I contact Aatheia for support?',
    answer:
      'Use the support contact shown in the website footer. The original FAQ copy says support aims to reply within 24 hours.',
  },
];
