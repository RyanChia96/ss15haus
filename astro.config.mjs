// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import { site } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  site: site.url,
  // Every page is prerendered for speed; the Vercel adapter stays for
  // Web Analytics / Speed Insights and any future server route.
  output: 'static',
  trailingSlash: 'always',
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
});
