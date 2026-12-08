import { defineConfig } from 'astro/config';

// Static output: every landing page is prerendered HTML.
export default defineConfig({
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
