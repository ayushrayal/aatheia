import { createLogger, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { v2AssetsAreLocal } from './scripts/v2-assets.mjs';

export default defineConfig(({ command }) => {
  // Version 2 photos are served from public/assets/v2 once `npm run assets:v2`
  // has copied them; until then they load from the live site, as in the
  // approved design file.
  const localAssets = v2AssetsAreLocal();
  if (command === 'build' && !localAssets) {
    createLogger().warn(
      '\n[v2 assets] Landing-page images still load from https://aatheia.com. ' +
        'Run "npm run assets:v2" and build again before replacing the live site.\n'
    );
  }

  const firstImage = localAssets
    ? '/assets/v2/male-style-before.webp'
    : 'https://aatheia.com/assets/male-style-before.webp';

  return {
    plugins: [
      react(),
      {
        name: 'aatheia-preload-hero',
        transformIndexHtml: () => [
          {
            tag: 'link',
            attrs: { rel: 'preload', as: 'image', href: firstImage, fetchpriority: 'high' },
            injectTo: 'head' as const,
          },
        ],
      },
    ],
    define: {
      __V2_ASSETS_LOCAL__: JSON.stringify(localAssets),
    },
  };
});
