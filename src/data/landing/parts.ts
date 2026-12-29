import type { GuideBookId, Note, StyleVars, Who } from './types';

const note = (title: string, text: string): Note => ({ title, text });

/* --------------------------------- Hair -------------------------------- */

export interface Haircut {
  page: string;
  name: string;
  notes: Note[];
}

export const HAIRCUTS: Record<Who, { book: GuideBookId; crop: StyleVars; cuts: Haircut[] }> = {
  him: {
    book: 'daniel',
    crop: { '--x0': 0.072, '--x1': 0.934, '--y0': 0.318, '--y1': 0.512, aspectRatio: '3.14' },
    cuts: [
      {
        page: '05',
        name: 'Textured crop',
        notes: [
          note(
            'What to ask for',
            'Ask for a short broken fringe with point-cut ends. Keep the natural temples and keep the line soft.'
          ),
          note(
            'Sides and back',
            'Taper around the ear and low at the nape with a light blend. Keep enough crown weight to prevent sticking up.'
          ),
          note(
            'Style it yourself',
            'On damp hair, finger-comb forward and separate the tips once. Let it settle; add a pea-tip of matte paste if needed.'
          ),
        ],
      },
      {
        page: '06',
        name: 'Brushed-back wave',
        notes: [
          note(
            'What to ask for',
            'Keep growing the front until it can curve back without springing straight up. Ask for long scissor layers and dry-check the front.'
          ),
          note(
            'Sides and back',
            'Leave a soft line near the temples, keep upper-back fullness and tidy only excess at the natural nape.'
          ),
          note(
            'Style it yourself',
            'Rake the front back with damp fingers, then let it fall slightly off centre. Use a little light grooming cream if needed.'
          ),
        ],
      },
    ],
  },
  her: {
    book: 'cleo',
    crop: { '--x0': 0.057, '--x1': 0.94, '--y0': 0.312, '--y1': 0.575, aspectRatio: '2.37' },
    cuts: [
      {
        page: '05',
        name: 'Collarbone line',
        notes: [
          note('Front line', 'Set the part at your natural break. Start the face pieces below the chin so they tuck.'),
          note(
            'Side length',
            'If the sides do not reach the collarbone yet, keep the length. Set the line when it falls there dry.'
          ),
          note('Rear edge', 'Keep the perimeter solid. Clean the shape without thinning the ends.'),
        ],
      },
      {
        page: '07',
        name: 'Long, soft frame',
        notes: [
          note('Face pieces', 'Start the short piece around the jaw for a softer grow-out, then blend down.'),
          note(
            'Behind the ear',
            'Keep enough length to tuck both sides. Do not lift the crown with short layers.'
          ),
          note(
            'Back length',
            'Wait for the length. When it reaches upper chest, soften the perimeter into a shallow U, not a deep point.'
          ),
        ],
      },
      {
        page: '09',
        name: 'Asymmetric jaw bob',
        notes: [
          note('Longer side', 'Set the longer edge just below the jaw. Check the diagonal with your head level.'),
          note(
            'Shorter side',
            'Tuck it behind the ear before cutting more. Keep enough length for the tuck to hold.'
          ),
          note('Nape', 'Keep the nape soft and the edge neat. Do not shave underneath the bob.'),
        ],
      },
    ],
  },
};

/* --------------------------------- Brows ------------------------------- */

export const BROW_CROP: StyleVars = {
  '--x0': 0.075,
  '--x1': 0.92,
  '--y0': 0.277,
  '--y1': 0.67,
  aspectRatio: '1.95',
};

export const BROW_NOTES: Note[] = [
  note('Keep', 'Keep the natural shape and tapered tails.'),
  note('Check', 'A few isolated strays, checked with a professional.'),
  note('Avoid', 'Thinning, reshaping, shortening tails or forcing symmetry.'),
];

/* -------------------------------- Outfits ------------------------------ */

export interface Outfit {
  page: string;
  name: string;
  occasion: string;
  wear: string;
  fit: string;
  where: string;
}

const outfit = (page: string, name: string, occasion: string, wear: string, fit: string, where: string): Outfit => ({
  page,
  name,
  occasion,
  wear,
  fit,
  where,
});

export const OUTFITS: Record<
  Who,
  { book: GuideBookId; question: string; crop: StyleVars; outfits: Outfit[] }
> = {
  him: {
    book: 'daniel',
    question: 'Why do I own so much and wear the same three things?',
    crop: { '--x0': 0.299, '--x1': 0.701, '--y0': 0.181, '--y1': 0.757, aspectRatio: '.4937' },
    outfits: [
      outfit(
        '11',
        'The Blue Chore Jacket',
        'Casual',
        'Indigo-blue chore jacket, ivory crew, dark rinse jeans and tan suede derbies.',
        'Leave space for the tee. Aim for the cuff at the wrist and a slight break over the shoe.',
        'Coffee, lunch or errands when it is cool enough for a light layer.'
      ),
      outfit(
        '21',
        'Ink and Stone',
        'Smart',
        'Ink hopsack blazer, ivory open collar, stone trousers and brown derbies.',
        'Keep a clean shoulder and the jacket sleeve at the wrist. Shorten the trouser to a slight break.',
        'Use only for an occasion that calls for smart dress.'
      ),
      outfit(
        '22',
        'Indigo Layers',
        'Smart',
        'Indigo tailored overshirt, pale blue shirt, navy chinos and suede loafers.',
        'The sleeves should show a neat edge rather than stack. Keep room through the thigh.',
        'A smart lunch or a relaxed office if useful.'
      ),
      outfit(
        '24',
        'Aubergine After Dark',
        'Evening',
        'Aubergine open-collar shirt, ink trousers and oxblood loafers.',
        'Leave a little drape below the chest and check the wrist and trouser hem under movement.',
        'An optional dinner look when you want richer colour.'
      ),
      outfit(
        '26',
        'Rust over Chocolate',
        'Evening',
        'Short rust jacket, chocolate tee, charcoal trousers and black Chelsea boots.',
        'Aim for the jacket just below the belt and enough ankle opening to clear the boot.',
        'A smarter option for a cool night.'
      ),
    ],
  },
  her: {
    book: 'cleo',
    question: 'Why is my wardrobe full and nothing goes together?',
    crop: { '--x0': 0.227, '--x1': 0.77, '--y0': 0.181, '--y1': 0.757, aspectRatio: '.6668' },
    outfits: [
      outfit(
        '12',
        'Aubergine, Tailored',
        'Work',
        'Deep aubergine single-breasted suit, ivory scoop-neck shell and black almond-toe flats.',
        'Button it and reach forward without a crease across the back. Hem the trousers in the flats.',
        'A meeting or a sharper workday.'
      ),
      outfit(
        '19',
        'Teal, Off Centre',
        'Casual',
        'Sewn asymmetric petrol jersey top with one bare shoulder, indigo bootcut jeans and woven flats.',
        'Reach with the sleeved arm and check the neckline stays put. Hem the jeans in flats.',
        'Coffee or a long lunch.'
      ),
      outfit(
        '26',
        'Clay & Cream',
        'At home',
        'Ivory sweetheart-neck cardigan, a below-calf terracotta column skirt with a side gather, and flat woven mules.',
        'Sit and stand in the skirt. The gathering should release below the hip, not pull it tight.',
        'An at-home day that might turn into lunch outside.'
      ),
      outfit(
        '16',
        'Sapphire Diagonal',
        'Party',
        'Sapphire one-shoulder jumpsuit with an open diagonal neckline, one long sleeve and black pointed flats.',
        'The neckline should not shift, the waist should drape, and the flare should clear the floor.',
        'Drinks or a dance floor.'
      ),
    ],
  },
};

/* -------------------------------- Colours ------------------------------ */

export interface ColourPair {
  name: string;
  main: string;
  second: string;
  page: string;
  text: string;
}

const pair = (name: string, main: string, second: string, page: string, text: string): ColourPair => ({
  name,
  main,
  second,
  page,
  text,
});

export const COLOURS: Record<Who, { book: GuideBookId; crop: StyleVars; pairs: ColourPair[] }> = {
  him: {
    book: 'daniel',
    crop: { '--x0': 0.35, '--x1': 0.65, '--y0': 0.215, '--y1': 0.51 },
    pairs: [
      pair(
        'Rust and ivory',
        '#8f3b22',
        '#e9dfca',
        '12',
        'Keep the rust matte and warm. A sliver of ivory at the neck gives it a cleaner edge.'
      ),
      pair(
        'Ink and stone',
        '#1c2538',
        '#b8ab99',
        '21',
        'Ink hopsack blazer, ivory open collar, stone trousers and brown derbies.'
      ),
      pair(
        'Peat and sand',
        '#444735',
        '#c9b797',
        '23',
        'Soft peat jacket, sand knit polo, graphite trousers and brown loafers.'
      ),
      pair(
        'Aubergine and ink',
        '#48263b',
        '#1c2538',
        '24',
        'Aubergine open-collar shirt, ink trousers and oxblood loafers.'
      ),
      pair(
        'Teal and black',
        '#1a4f55',
        '#1d2023',
        '25',
        'Dark jacket, teal open-neck knit, washed black jeans and dark chukkas.'
      ),
    ],
  },
  her: {
    book: 'cleo',
    crop: { '--x0': 0.3, '--x1': 0.7, '--y0': 0.195, '--y1': 0.585 },
    pairs: [
      pair(
        'Clay and cream',
        '#97401f',
        '#efe3cf',
        '26',
        'A below-calf terracotta column skirt under an ivory sweetheart-neck cardigan.'
      ),
      pair(
        'Black cherry and ink',
        '#4a1c2c',
        '#1c1f2b',
        '12',
        'Use an ink or black flat to keep the column uninterrupted.'
      ),
      pair(
        'Petrol and cocoa',
        '#164f50',
        '#5c4033',
        '19',
        'Wear petrol as the soft sheen near your face. Matte cocoa trousers anchor it.'
      ),
      pair(
        'Sapphire and black',
        '#20318f',
        '#17181d',
        '16',
        'The bare shoulder and uninterrupted blue make the outfit feel complete without much jewellery.'
      ),
    ],
  },
};

/* ------------------------------ Accessories ---------------------------- */

export const ACCESSORIES: Record<
  Who,
  { book: GuideBookId; page: string; question: string; intro: string; crop: StyleVars; notes: Note[] }
> = {
  him: {
    book: 'daniel',
    page: '27',
    question: 'Watch, bracelet, ring. How much is too much?',
    intro: 'One narrow detail at a time, sized to you. Glasses too, if you wear them.',
    crop: { '--x0': 0.064, '--x1': 0.936, '--y0': 0.181, '--y1': 0.613, aspectRatio: '1.428' },
    notes: [
      note('Smartwatch', 'Try a matte band. The case should not hang beyond the edges of the wrist.'),
      note('Bracelet', 'A lightweight brushed-silver or dark cord bracelet is enough on the other arm.'),
      note('Ring', 'Start with one narrow band. You do not need all three accessories at once.'),
    ],
  },
  her: {
    book: 'cleo',
    page: '29',
    question: 'What jewellery do I wear every day?',
    intro: 'Small, light and in proportion. The guide covers glasses and watches in the same way.',
    crop: { '--x0': 0.06, '--x1': 0.938, '--y0': 0.27, '--y1': 0.52, aspectRatio: '2.48' },
    notes: [
      note(
        'Ear',
        'Try a lightweight smooth plug in your existing size, or a small hollow hoop only if it suits your piercing.'
      ),
      note('Neck', 'Try a fine, adjustable chain that sits inside a V or open square neck. Skip a heavy pendant.'),
      note('Hand', 'Choose a thin ring with rounded edges or a loose, light chain bracelet.'),
    ],
  },
};

/* ------------------------------- Fragrance ----------------------------- */

export interface Scent {
  label: string;
  name: string;
  text: string;
}

const scent = (label: string, name: string, text: string): Scent => ({ label, name, text });

export const SCENTS: Record<Who, { page: number; scents: Scent[] }> = {
  him: {
    page: 30,
    scents: [
      scent(
        'First sample',
        'Diptyque Tam Dao EDT',
        'Start with its dry, airy sandalwood and cedar character. Ask for a sample before buying.'
      ),
      scent('Alternative', 'Wonderwood', 'Comme des Garçons. Drier and denser woods; skip if it carries too far.'),
      scent(
        'How to compare',
        'One spray on skin',
        'Try one on each of two days. Check at 30 minutes and again after two hours, away from your clothes.'
      ),
    ],
  },
  her: {
    page: 31,
    scents: [
      scent(
        'First sample',
        'Bergamot and green tea',
        'Look for tart citrus and dry tea rather than sweet lemonade. If it stays bright after an hour, keep it.'
      ),
      scent(
        'Alternative',
        'Airy iris and clean musk',
        'Choose a transparent skin musk with a soft iris edge, not a powdery violet or vanilla base.'
      ),
      scent(
        'How to compare',
        'One spray, one day',
        'Start with one spray and wait an hour. Sample the other on a different day.'
      ),
    ],
  },
};
