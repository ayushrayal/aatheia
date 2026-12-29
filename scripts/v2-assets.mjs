/**
 * The images and the hero film used by the Version 2 landing page.
 *
 * `npm run assets:v2` copies them from the live site into public/assets/v2 so
 * the project no longer depends on aatheia.com for anything it shows. Once
 * every file is there, vite.config.ts switches the page to the local copies
 * by itself. Run it before this version replaces the site at aatheia.com.
 */
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://aatheia.com';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TARGET = join(ROOT, 'public', 'assets', 'v2');

const IMAGES = [
  'male-style-before.webp',
  'stages/male-01-hair.webp',
  'stages/male-02-beard.webp',
  'stages/male-03-glasses.webp',
  'stages/male-04-outfit.webp',
  'male-style-after.webp',
  'hero-film-before.webp',
  'stages/female-01-hair.webp',
  'stages/female-02-glasses.webp',
  'stages/female-03-outfit.webp',
  'hero-film-after.webp',
  'hero-before-after.mp4',
  'male-hair-guide.webp',
  'male-beard-views.webp',
  'woman-5-0.jpeg',
  'woman-10-0.jpeg',
  'outfit-work-realism-r2.webp',
  'skin-cream-v3.webp',
  'fragrance-editorial-v1.png',
  ...['man', 'woman'].flatMap((who) => [
    `capture-${who}-guide-v1.png`,
    `capture-${who}-right-profile-v1.jpg`,
    `capture-${who}-hair-rear-v1.jpg`,
    `capture-${who}-wrist-hand-v2.jpg`,
  ]),
];

const GUIDE_PAGES = {
  daniel: ['01', '05', '06', '08', '10', '11', '12', '21', '22', '23', '24', '25', '26', '27', '30'],
  cleo: ['01', '05', '07', '09', '10', '11', '12', '16', '19', '26', '28', '29', '31'],
};

/** Where each file comes from, and where it goes inside public/assets/v2. */
export const V2_ASSETS = [
  ...IMAGES.map((name) => ({ from: `${ORIGIN}/assets/${name}`, to: name })),
  ...Object.entries(GUIDE_PAGES).flatMap(([book, pages]) =>
    pages.map((n) => ({
      from: `${ORIGIN}/guide/assets/experiment-v13/${book}-book/page-${n}.webp`,
      to: `guides/${book}-book/page-${n}.webp`,
    }))
  ),
];

const isPresent = (to) => {
  const file = join(TARGET, to);
  return existsSync(file) && statSync(file).size > 0;
};

/** True once every Version 2 file is in public/assets/v2. */
export function v2AssetsAreLocal() {
  return V2_ASSETS.every(({ to }) => isPresent(to));
}

async function download() {
  let failed = 0;
  for (const { from, to } of V2_ASSETS) {
    if (isPresent(to)) continue;
    try {
      const res = await fetch(from);
      const type = res.headers.get('content-type') ?? '';
      if (!res.ok || !/^(image|video)\//.test(type)) throw new Error(`${res.status} ${type}`);
      const bytes = Buffer.from(await res.arrayBuffer());
      const file = join(TARGET, to);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, bytes);
      console.log(`saved  ${to} (${Math.round(bytes.length / 1024)} KB)`);
    } catch (error) {
      failed += 1;
      console.error(`FAILED ${from}: ${error instanceof Error ? error.message : error}`);
    }
  }
  if (failed) {
    console.error(`\n${failed} of ${V2_ASSETS.length} files are missing. Run the command again to retry them.`);
    process.exitCode = 1;
  } else {
    console.log(`\nAll ${V2_ASSETS.length} files are in public/assets/v2. The next build uses them.`);
  }
}

const runDirectly =
  Boolean(process.argv[1]) &&
  resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase();
if (runDirectly) await download();
