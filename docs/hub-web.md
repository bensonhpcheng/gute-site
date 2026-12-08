# hub-web — GÜTE Web Dev notes

Stand-in for project memory `areas/hub-web.md` (Web Dev sessions can't write memory yet).
Not published: `docs/` is in `.eleventyignore`.

## Setup (actual, Dec 2026)
- Repo bensonhpcheng/gute-site, Eleventy 3, GitHub Pages via Actions on push to `main` (main = live).
- Live domain: thegutecompany.com (CNAME). gutefoodco.com status unknown.
- Forms: Google Apps Script (google-apps-script/Code.gs) → Sheet → Kit. Not Formspree.
- Products: `_data/products.js` drives /products.html and /products/<slug>.html.
- Cache-busting: `_data/build.js` stamps `?v=` on gute.css / gute.js each build.
- Skill text (content.js / Formspree / gutefoodco.com) is out of date; flagged to Benson.

## Log
- 2026-12-08 — Already live on main: Products section (Crunch, Gute Cookie, GÜTE Sticks), "Fiber you can taste" hero tagline, COGS alignment (6 fibers, 20 ingredients, equal pea/rice, lemon juice powder, NFP toggle labels), static "1 GÜTE = ___" tiles.
- 2026-12-08 — Branched uncommitted work:
  - `fix/cache-busting`: `?v=` on CSS/JS, `img {max-width:100%}`. Fixes Products page rendering with stale cached CSS.
  - `feat/eq-slider`: interactive "1 GÜTE = ___" pile-up slider. HOLD: gram-based (10g/6g) = "Hold" claim.

- 2026-12-08 — Staging setup (on `staging` branch): `_data/env.js` (SITE_ENV=staging → noindex meta, robots Disallow, yellow STAGING ribbon, forms skip real submissions); `npm run dev:staging` / `build:staging`. Site-wide footer disclaimer added (Benson: claims not blocked, use a disclaimer instead).
- Flow: feature branch → merge into `staging` → check preview (desktop + mobile) → Benson OK → merge `staging` into `main` (live).
- 2026-12-08 — Staging host live: Netlify builds the `staging` branch (public URL, used for feedback from Li and others). URL: https://gute-site.netlify.app/ (verified: robots.txt blocks crawlers → SITE_ENV=staging is active). Benson wants more changes on staging before the next go-live.

- 2026-12-08 — Staging: Products header → "Different ways to enjoy a nutrient-dense snack, packed with fiber and protein." (new `.pp-title-long` size); Story name card → "Every bar is built to be "good" for your gut."

## Decisions
- 2026-12-08 — Claims: Approved Claims list is not a blocker; keep claims, cover with a disclaimer (footer, site-wide).

## Open items
1. Claims cleanup vs Approved Claims (hub-compliance, still DRAFT): keto, GLP-1, low-FODMAP, low glycemic, organic, gut-health effects, sustainable (Never); gram counts, NFP, gluten-free, 1 GÜTE comparisons (Hold); "Formulated Without Major Allergens" → "no top 9 allergens" (D only); Sticks "no peanuts or tree nuts" (Hold).
2. COGS (Low FODMAP Blueberry Regular Chocolate, Dec 3): serving 45.2 g vs site ~42 g; fiber estimate ~6–7 g vs 10 g; NFP needs recalculation; Quinoa row names amaranth product; no lemon/cranberry tabs.
3. New SKUs: Sticks name (Content Studio); cookie/sticks NFP; Claude Design mockups for product pages (built before mockup rule).
4. Photos: cookie, sticks, apple-fiber.jpg (from Li).
