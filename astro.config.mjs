import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lmolina32.github.io',
  // Keep line breaks in the HTML, so a link at the start of a line keeps the space before it.
  compressHTML: false,
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
