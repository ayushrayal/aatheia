import type { QuizPath } from '../../types/quiz';

/* ------------------------------------------------------------------
 * Questionnaire image mapping
 *
 * Every key below is the base filename of an image in the original
 * "07 Questionnaire artwork" set (e.g. 'tops-0' → tops-0.jpg). The mapping
 * is ported from the reference site’s flow-visuals.js, including the
 * per-question and per-path overrides.
 *
 * To add or replace an image: drop the file into
 *   public/assets/quiz/options/<key>.jpg   (answer-option photos)
 *   public/assets/quiz/<file>              (question-level artwork)
 * using the same filename. No code change is needed. If a mapped file is
 * missing, the option falls back to a plain text tile.
 * ------------------------------------------------------------------ */

export const QUIZ_OPTION_IMAGE_DIR = '/assets/quiz/options';
export const QUIZ_ARTWORK_DIR = '/assets/quiz';

export const optionImageSrc = (key: string) => `${QUIZ_OPTION_IMAGE_DIR}/${key}.jpg`;

/** Default photo for an answer value, regardless of question. */
const OPTION_IMAGES: Record<string, string> = {
  // Tops
  'Plain tees': 'tops-0',
  Tees: 'tops-0',
  'Printed tees': 'tops-1',
  Polos: 'tops-2',
  'Casual shirts': 'tops-3',
  Shirts: 'tops-3',
  'Knitted tops': 'tops-4',
  Overshirts: 'tops-5',
  'Sweatshirts or hoodies': 'tops-6',
  'Jackets or blazers': 'tops-7',
  Blouses: 'tops-8',
  'Camisoles or sleeveless tops': 'tops-9',
  'Longer tops or tunics': 'tops-10',
  Cardigans: 'tops-11',
  // Bottoms and one-pieces
  Jeans: 'bottoms-0',
  Chinos: 'bottoms-1',
  'Tailored trousers': 'bottoms-2',
  'Relaxed trousers': 'bottoms-3',
  Shorts: 'bottoms-4',
  Trousers: 'bottoms-6',
  Skirts: 'bottoms-8',
  Dresses: 'bottoms-9',
  Jumpsuits: 'bottoms-10',
  // Shoes
  Trainers: 'shoes-0',
  Loafers: 'shoes-1',
  'Lace-up formal shoes': 'shoes-2',
  Boots: 'shoes-3',
  Sandals: 'shoes-4',
  Flats: 'shoes-6',
  'Flat sandals': 'shoes-8',
  'Ankle boots': 'shoes-9',
  'Tall boots': 'shoes-10',
  'Low or block heels': 'shoes-11',
  'Higher heels': 'accessories-8',
  // Accessories
  Watch: 'accessories-0',
  Smartwatch: 'accessories-1',
  'Necklace or chain': 'accessories-2',
  Necklaces: 'accessories-10',
  Earrings: 'accessories-3',
  Rings: 'accessories-4',
  Bracelet: 'accessories-11',
  'Bracelets or bangles': 'accessories-5',
  Glasses: 'accessories-6',
  Sunglasses: 'accessories-7',
  // Coverage
  Sleeveless: 'coverage-0',
  'Short sleeves': 'coverage-1',
  'Elbow-length sleeves': 'coverage-2',
  'Long sleeves': 'coverage-3',
  'Closed neck': 'coverage-4',
  'Higher neck': 'coverage-4',
  'Open collar': 'coverage-5',
  'Open neck': 'coverage-6',
  'Deeper neckline': 'coverage-7',
  'Above-knee': 'coverage-8',
  'Knee-length': 'coverage-9',
  'Below-knee': 'coverage-10',
  'Full length': 'coverage-11',
  'Full trousers': 'fit-9',
  'Shorter shorts': 'fit-7',
  'Longer shorts': 'fit-8',
  // Fit areas
  Shoulders: 'fit-0',
  Chest: 'fit-1',
  'Chest/bust': 'fit-11',
  Waist: 'fit-2',
  'Hips or seat': 'fit-3',
  Thighs: 'fit-4',
  'Sleeve length': 'fit-5',
  'Trouser length': 'fit-6',
  // Hair texture
  Straight: 'hair-0',
  Wavy: 'hair-1',
  Curly: 'hair-2',
  Coily: 'hair-3',
  // Scent
  'Fresh citrus': 'scent-0',
  'Clean and airy': 'scent-1',
  'Green or herbal': 'scent-2',
  'Soft flowers': 'scent-3',
  'Warm wood': 'scent-4',
  Spicy: 'scent-5',
  'Sweet or vanilla': 'scent-6',
  'Very sweet scents': 'scent-6',
  'Floral scents': 'scent-3',
  'Smoky scents': 'scent-7',
};

type Overrides = Record<string, string>;

/** Question-specific overrides: `both`, then the active path, win over the defaults. */
const QUESTION_OVERRIDES: Record<string, { both?: Overrides; men?: Overrides; women?: Overrides }> = {
  B04: {
    women: {
      Shoulders: 'fit-10',
      'Chest/bust': 'fit-11',
      Waist: 'fit-correction-5',
      'Hips or seat': 'fit-correction-6',
      Thighs: 'fit-correction-7',
      'Sleeve length': 'fit-correction-8',
      'Trouser length': 'fit-correction-9',
    },
  },
  C06M: {
    both: {
      Sleeveless: 'fit-correction-0',
      'Short sleeves': 'fit-correction-1',
      'Long sleeves': 'fit-correction-2',
      'Closed neck': 'fit-correction-3',
      'Open collar': 'fit-correction-4',
    },
  },
  H01: {
    men: {
      'Thinner areas': 'extra-9',
      'Patches with less hair': 'patch-male',
      'Hairline moving back': 'extra-3',
      'Shaved head': 'hair-11',
      'No hair': 'extra-5',
    },
    women: {
      'Thinner areas': 'extra-2',
      'Patches with less hair': 'extra-4',
      'Hairline moving back': 'correction-0',
      'Shaved head': 'correction-1',
      'No hair': 'extra-6',
    },
  },
  F01M: {
    both: {
      'Clean-shaven': 'correction-6',
      Stubble: 'correction-7',
      Beard: 'correction-8',
      Moustache: 'correction-9',
      'A combination': 'correction-10',
    },
  },
  F02: { both: { 'Fairly evenly': 'correction-8', 'Patchy in places': 'correction-11' } },
  F03: {
    both: {
      'Clean-shaven': 'correction-6',
      Stubble: 'correction-7',
      'A beard': 'correction-8',
      'A moustache': 'correction-9',
    },
  },
  H02: { men: { Straight: 'hair-4', Wavy: 'hair-5', Curly: 'hair-6', Coily: 'hair-7' } },
  H03: {
    men: { 'Thick and full': 'extra-7', 'Somewhere in between': 'extra-8', 'Thin or sparse': 'extra-9' },
    women: { 'Thick and full': 'extra-10', 'Somewhere in between': 'hair-1', 'Thin or sparse': 'extra-11' },
  },
  G02W: { both: { Jeans: 'bottoms-5', Shorts: 'bottoms-7' } },
  G03W: { both: { Trainers: 'shoes-5', Loafers: 'shoes-7' } },
};

/** Answers that never carry a photo (rendered as a quiet "—" tile). */
const QUIET_OPTIONS = new Set([
  'Nothing to rule out',
  'Not sure',
  'None',
  'Nothing in particular',
  'No strong preference',
  'I prefer no fragrance',
  'No changes',
  'Skip',
]);

/** Image key for an answer option, or null if the option has no photo. */
export function getOptionImageKey(questionId: string, value: string, path: QuizPath | null): string | null {
  if (QUIET_OPTIONS.has(value)) return null;
  const o = QUESTION_OVERRIDES[questionId];
  return o?.both?.[value] ?? (path ? o?.[path]?.[value] : undefined) ?? OPTION_IMAGES[value] ?? null;
}

/**
 * Questions shown as a picture grid on the reference site. All other
 * questions use text answer buttons.
 */
export function usesPictureOptions(questionId: string): boolean {
  return (
    questionId === 'S01' ||
    questionId.startsWith('C06') ||
    /^G|^A01|^C08|^FR0[24]|^B04|^H0[123]|^F0/.test(questionId)
  );
}

/**
 * C08 uses drawn colour/pattern studies instead of photos (CSS backgrounds,
 * from the reference site). Index matches the visible option order.
 */
export const COLOUR_STUDIES: Record<string, { background?: string; colors: string[] }> = {
  'Plain colours': { colors: ['#273f4c', '#c4bdad', '#7d896f'] },
  'Subtle patterns': {
    background: 'repeating-linear-gradient(90deg,#ddd 0,#ddd 3px,#425c69 3px,#425c69 4px)',
    colors: ['#273f4c80', '#c4bdad80', '#7d896f80'],
  },
  'Bright colours': { colors: ['#b54d36', '#e3ba55', '#7d896f'] },
  'Large prints': {
    background: 'repeating-linear-gradient(45deg,#516c64 0,#516c64 12px,#c1b9a2 12px,#c1b9a2 24px)',
    colors: ['#273f4c4d', '#c4bdad4d', '#7d896f4d'],
  },
};

/* ------------------------------------------------------------------
 * Question-level artwork (one illustration per question screen).
 * Some artwork files hold the men’s version on the left half and the
 * women’s version on the right half: `crop` says which half to show.
 * Not rendered by the current quiz layout; ready for when a slot is added.
 * ------------------------------------------------------------------ */

export interface QuestionArtwork {
  src: string;
  alt: string;
  crop?: 'left' | 'right';
}

const art = (file: string, alt: string, crop?: 'left' | 'right'): QuestionArtwork => ({
  src: `${QUIZ_ARTWORK_DIR}/${file}`,
  alt,
  crop,
});

export function getQuestionArtwork(questionId: string, path: QuizPath | null): QuestionArtwork | null {
  const w = path === 'women';
  const half = w ? 'right' : 'left';
  const id = questionId;
  if (id === 'S01') return art('quiz-entry-refined-v2.webp', 'Masculine and feminine styling examples');
  if (id === 'AGE01' || id === 'B02') return null;
  if (id === 'B03') return art(`options/build-${w ? 1 : 0}.jpg`, 'Fictional fully clothed adult build reference');
  if (id === 'C01') return art('quiz-entry.png', 'Two fictional outfit directions', half);
  if (id.startsWith('FR')) return art('options/scent-10.jpg', 'Perfume sampling strips');
  if (id.startsWith('G01')) return art(`options/tops-${w ? 8 : 2}.jpg`, 'Garment construction and fabric detail');
  if (id.startsWith('G02')) return art(`options/bottoms-${w ? 6 : 2}.jpg`, 'Trouser drape and shape');
  if (id.startsWith('G03')) return art(`options/shoes-${w ? 7 : 1}.jpg`, 'Footwear shape and material');
  if (id === 'R01') return art(`options/correction-${w ? 3 : 4}.jpg`, 'Natural brows, representative detail');
  if (id.startsWith('K')) return art('options/correction-5.jpg', 'Simple skincare products and towel');
  if (id.startsWith('F0')) return art('options/correction-8.jpg', 'Representative facial-hair grooming detail');
  if (id.startsWith('H')) return art('quiz-hair.png', 'Fictional hair styling example', half);
  if (w && ['E01', 'E02', 'X01', 'X02'].includes(id)) {
    return art(`options/fit-correction-${id.startsWith('X') ? 11 : 10}.jpg`, 'Fictional complete outfit');
  }
  if (id.startsWith('A')) return art('quiz-accessories.png', 'Fictional accessories styling example', half);
  if (/^B|^C0[5-7]/.test(id)) return art('quiz-fit.png', 'Fictional fit styling example', half);
  if (!w && ['E01', 'E02', 'O01', 'X01', 'X02'].includes(id)) {
    const file = id === 'O01' ? 'office.png' : id.startsWith('X') ? 'gym.png' : 'evening.png';
    return art(file, 'Fictional complete outfit for the selected context');
  }
  return art('quiz-entry.png', 'Fictional styling example', half);
}

/**
 * S01 path tiles: one shared artwork, men’s styling on the left half,
 * women’s styling on the right half.
 */
export function getPathOptionArtwork(value: string): QuestionArtwork {
  return art(
    'quiz-entry-refined-v2.webp',
    value === 'Women’s' ? 'Feminine styling example' : 'Masculine styling example',
    value === 'Women’s' ? 'right' : 'left'
  );
}

/** Every image file referenced above, for asset checks. */
export function allReferencedImageFiles(): string[] {
  const keys = new Set<string>(Object.values(OPTION_IMAGES));
  for (const o of Object.values(QUESTION_OVERRIDES)) {
    for (const map of [o.both, o.men, o.women]) Object.values(map ?? {}).forEach((k) => keys.add(k));
  }
  return [...keys].map((k) => `options/${k}.jpg`);
}
