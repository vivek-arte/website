// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  // Used for canonical URLs, Open Graph tags and the sitemap.
  site: 'https://vivekarte.in',
  // Emit /publications.html etc. so every URL from the old Jekyll site keeps working.
  build: { format: 'file' },
  // Pages that moved; keep old links and bookmarks working.
  redirects: {
    '/publications': '/research.html', // now the Research page
    '/teaching': '/CV.html#teaching', // now a section of the CV page
  },
  integrations: [sitemap(), icon()],
});
