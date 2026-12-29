import type { GuideBookId } from './types';

/*
 * Version 2 photos come from public/assets/v2 when they have been copied
 * there (npm run assets:v2), and from the live site until then. The file
 * list is in scripts/v2-assets.mjs: add new files there as well.
 */
const LIVE_SITE = 'https://aatheia.com';
const IMAGES = __V2_ASSETS_LOCAL__ ? '/assets/v2/' : `${LIVE_SITE}/assets/`;
const GUIDES = __V2_ASSETS_LOCAL__ ? '/assets/v2/guides/' : `${LIVE_SITE}/guide/assets/experiment-v13/`;

export const image = (name: string): string => `${IMAGES}${name}`;

/** One page of a sample guide, e.g. guidePage('daniel', '05'). */
export const guidePage = (book: GuideBookId, page: string): string => `${GUIDES}${book}-book/page-${page}.webp`;

export const GUIDE_PAGE_SIZE = { width: 1102, height: 1558 } as const;

export const guidePageAlt = (page: string): string =>
  `Sample guide ${page === '01' ? 'cover' : `page ${Number(page)}`}`;
