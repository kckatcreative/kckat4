# kckat4

Personal site built with [Astro](https://astro.build). Every page is static; the Bookshelf pulls covers from Google Books when the site is built.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the finished site to dist/
```

For book covers, copy `.env.example` to `.env` and add a free Google Books API key (Google Cloud → APIs & Services → enable **Books API** → Credentials → API key). Without a key, books show as title tiles. When deploying, add `GOOGLE_BOOKS_API_KEY` as an environment variable on your host.

## Where to edit things

| What | File |
|---|---|
| Site colors (background, accent, text on accent, text) | `src/styles/global.css` (top of file) |
| One page's colors | add `theme={{ bg, accent, accentText, text }}` to `<Base>` in that page (see `src/pages/handmade-2026.astro`) |
| Social links | `src/data/site.ts` |
| Books | `src/data/books.ts` (instructions at the top for picking a specific cover) |
| Articles list | `src/pages/articles.astro` |
| Menu links | `src/components/Nav.astro` |
| Lunar calendars / handmade items / cats | the list at the top of each page in `src/pages/` |
| Photos and fonts | `public/photos/`, `public/fonts/` |

## Pages

- `/` home · `/about` · `/articles` · `/bookshelf` · `/lunar-calendars` · `/handmade-2026` · `/cats`
- `/work` is hidden: rename `src/pages/_work.astro` to `work.astro` and uncomment its line in `Nav.astro` to bring it back.
- New page: create `src/pages/your-page.astro` (copy an existing one) — it's live at `/your-page`.
