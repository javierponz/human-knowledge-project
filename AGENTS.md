# human-knowledge-project
Research-backed editorial site proposing a new architecture of human knowledge for the age of AI (Astro, static). Live: https://human-knowledge-project.technoir.cloud

## Commands
- Check (before every commit and deploy): `npm run check`
- Verify bibliography URLs online (before adding sources): `npm run verify`
- Re-render `public/og.png` and the touch icon (local Chrome): `node scripts/render-brand.mjs`
- Screenshots of the live site (local Chrome): `npm run shots`
- Dev: `npm run dev`
- Deploy: `./scripts/deploy.sh`

## Non-negotiables
1. `src/data/framework.mjs` is the single definition of domains, links, lineage, fields and capabilities; `src/data/sources.mjs` the single bibliography. Pages cite with `<Cite id>` and never hand-write a reference (the build fails on unknown ids).
2. Every substantive passage sits in a `<Claim kind>`: history, evidence, proposition or scenario. Never present a scenario or our 90% planning assumption as evidence, and never attribute that figure to METR, Shapiro or anyone else.
3. Every line on the map must mean something: a link needs named shared disciplines, a lineage entry a real historical art or faculty. `src/lib/framework.test.mjs` enforces it.
4. Shapiro's essays are commentary (scenario frameworks), not measurement. METR figures are as of 20 Nov 2026; update the date with the numbers.
5. Summaries in our own words; quotes under 15 words. No fabricated citations: add a source only after `npm run verify` (or Crossref for DOIs behind bot walls) confirms it.
6. Colours live only in `src/styles/global.css` tokens; `--gold` is ornament, `--gold-ink` is text. `scripts/check.mjs` enforces contrast.
7. Domain `body[0]` opens with history, then a sentence starting with the domain name or "In this framework" (the page tags only the historical part).
