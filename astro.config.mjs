import { defineConfig } from 'astro/config';

export default defineConfig({
  image: {
    // Lets Astro download + shrink book covers at build time (from Google Books,
    // or any https image you set with `cover:` in src/data/books.ts).
    remotePatterns: [{ protocol: 'https' }],
  },
});
