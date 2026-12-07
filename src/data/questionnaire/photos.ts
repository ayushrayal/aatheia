/**
 * The seven guided photo prompts, worded exactly as in the live
 * questionnaire reference (Aatheia – Live Questionnaire, 7 December 2026).
 * Asked after payment, before the remaining (after-payment) questions.
 */
export interface PhotoPrompt {
  id: string;
  number: string;
  title: string;
  instruction: string;
  /** Camera hint for phones: front camera for selfies, back camera otherwise. */
  capture: 'user' | 'environment';
}

export const PHOTO_PROMPTS: readonly PhotoPrompt[] = [
  {
    id: 'face-front',
    number: '01',
    title: 'Face close-up, from the front',
    instruction: 'Face forward, keeping your hairline and chin in frame.',
    capture: 'user',
  },
  {
    id: 'head-left',
    number: '02',
    title: 'Head, left profile',
    instruction: 'Turn your head fully left side-on, keeping your hairline, ear and chin visible.',
    capture: 'environment',
  },
  {
    id: 'head-right',
    number: '03',
    title: 'Head, right profile',
    instruction: 'Turn your head fully right side-on, keeping your opposite profile and ear visible.',
    capture: 'environment',
  },
  {
    id: 'hair-crown',
    number: '04',
    title: 'Hair & crown, from rear',
    instruction: 'Turn away from the camera so the crown and texture of your hair are clear.',
    capture: 'environment',
  },
  {
    id: 'body-front',
    number: '05',
    title: 'Full body, from the front',
    instruction: 'Face forward, with your whole body in frame from head to toe.',
    capture: 'environment',
  },
  {
    id: 'body-side',
    number: '06',
    title: 'Full body, from the side',
    instruction: 'Stand side-on in your natural posture, with your whole body in frame.',
    capture: 'environment',
  },
  {
    id: 'wrist-hand',
    number: '07',
    title: 'Wrist & hand undertone',
    instruction: 'Hold your inner wrist and back of hand in natural light to capture skin undertone.',
    capture: 'environment',
  },
];

/** Supported uploads, per the reference: JPEG, PNG, WebP. */
export const PHOTO_ACCEPT = 'image/jpeg,image/png,image/webp';
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
