import { defineConfig } from 'astro/config';

// format 'file' builds about.html, projects.html and so on, so plain relative links work on any host.
export default defineConfig({
  site: process.env.SITE_URL || 'https://blaise.seahawkdirect.com',
  build: { inlineStylesheets: 'always', format: 'file' },
});
