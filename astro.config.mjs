// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site: every page is built to plain HTML in dist/, hosted on Firebase Hosting (firebase.json).
// `site` gives the canonical URLs, the absolute link-preview images and the sitemap.
export default defineConfig({
  site: 'https://rexlys.fr',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/signature') })],
  devToolbar: { enabled: false },
});
