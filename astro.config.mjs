import { defineConfig } from 'astro/config';

export default defineConfig({
  // Put the styles inside each page, so phones on slow data need one request less.
  build: { inlineStylesheets: 'always' },
  // No floating Astro toolbar while previewing.
  devToolbar: { enabled: false },
});
