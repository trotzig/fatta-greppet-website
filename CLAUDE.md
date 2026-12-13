# Fatta Greppet website

Small static Astro site in Swedish: a start page, one page per episode, an episode archive and a guide to Swedish golf podcasts. See README.md for commands and publishing.

## Where things are

- Links, host bios, meta description, `demo` flag: `src/lib/site.ts`
- `<head>`, footer, Plausible and the "Spela" event, shared by all pages: `src/layouts/Sida.astro`
- Start page copy and markup: `src/pages/index.astro`
- Episode pages and archive: `src/pages/avsnitt/[id].astro`, `src/pages/avsnitt/index.astro`
- Guide to Swedish golf podcasts: `src/pages/svenska-golfpoddar.astro`, entries in `src/lib/poddar.ts`
- JSON-LD: `src/lib/schema.ts`
- `llms.txt`: `src/pages/llms.txt.ts`
- Styles: `src/styles.css` (mobile first, breakpoints at 620 and 960 px)
- Episodes: `src/lib/episodes.ts` (build), `src/lib/live.ts` (browser adds newer ones), `src/lib/text.ts` (shared parsing)

Ignore `playground/` and `dist/`. They are rejected sketches and build output.

## Rules

- Site copy, code comments and README are in Swedish. Commit messages are in English.
- The site is live on `fattagreppet.se` (apex, no `www`). Keep `demo = false`; `true` builds for `demo.fattagreppet.se` and adds `noindex`.
- `live.ts` clones the first episode `<li>` and finds episodes already shown by `data-id`. If you change that markup in `index.astro`, check `live.ts` too. Episodes it adds link to Buzzsprout, because their own page does not exist until the next build.
- Guide entries in `poddar.ts` are written in our own words. Never copy another show's description, artwork or logo, and update the `updated` date when the list is reviewed.
- Episode text comes from Buzzsprout. Never edit or hardcode it here.
- Run `npm run images` only after changing `public/favicon.svg` or `src/assets/soffan.jpg`.
- The repo is public. Don't commit personal details or private notes.

## Checking changes

- Copy changes: `npm run build` is enough. If a headline changes, also look at it at 375 px wide.
- Layout changes: look at 375 px and 1360 px. Portraits are lazy-loaded, so scroll and wait before a screenshot.
- `live.ts` changes: remove the first `.episodes li` in the browser, rerun the script and compare the result with the built markup.
- Pushing to `main` publishes the site. GitHub caches pages for 10 minutes, so add `?v=...` when checking the live site.
