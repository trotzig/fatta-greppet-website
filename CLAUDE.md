# Fatta Greppet website

One-page static Astro site in Swedish. See README.md for commands and publishing.

## Where things are

- Links, host bios, meta description, `demo` flag: `src/lib/site.ts`
- All other copy, markup, JSON-LD: `src/pages/index.astro`
- Styles: `src/styles.css` (mobile first, breakpoints at 620 and 960 px)
- Episodes: `src/lib/episodes.ts` (build), `src/lib/live.ts` (browser adds newer ones), `src/lib/text.ts` (shared parsing)

Ignore `playground/` and `dist/`. They are rejected sketches and build output.

## Rules

- Site copy, code comments and README are in Swedish. Commit messages are in English.
- The site is live on `fattagreppet.se` (apex, no `www`). Keep `demo = false`; `true` builds for `demo.fattagreppet.se` and adds `noindex`.
- `live.ts` clones the first episode `<li>`. If you change that markup in `index.astro`, check `live.ts` too.
- Episode text comes from Buzzsprout. Never edit or hardcode it here.
- Run `npm run images` only after changing `public/favicon.svg` or `src/assets/soffan.jpg`.
- The repo is public. Don't commit personal details or private notes.

## Checking changes

- Copy changes: `npm run build` is enough. If a headline changes, also look at it at 375 px wide.
- Layout changes: look at 375 px and 1360 px. Portraits are lazy-loaded, so scroll and wait before a screenshot.
- `live.ts` changes: remove the first `.episodes li` in the browser, rerun the script and compare the result with the built markup.
- Pushing to `main` publishes the site. GitHub caches pages for 10 minutes, so add `?v=...` when checking the live site.
