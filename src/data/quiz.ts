/**
 * Style quiz data.
 *
 * The questionnaire itself (questions, men’s/women’s sequences, branching
 * rules and image mapping) lives in ./questionnaire. This file re-exports it
 * and keeps the photo guidelines used after the quiz.
 */
export * from './questionnaire';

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
