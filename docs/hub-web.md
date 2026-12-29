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

- 2026-12-09 — Li's product photos found: Drive folder "Product Photo" (ID 14N4hdA_0Q53r2qJeH6yPA8p74b4Ezu4t), 8 HEIC (IMG_8100–8107, Dec 9). Added `npm run photos` (scripts/prep-photos.js): photos-inbox/ (git-ignored) → images/products/*.jpg, 1600px, q80. Waiting on Benson to download + run; then map photos to products in `_data/products.js`. Benson placed the HEICs in images/productPics/ (would be published + committed raw) — asked to move them to photos-inbox/ before running.

- 2026-12-09 — Photos converted to images/products/img-8100…8107.jpg. Cookie (Dec 5 batch): 8100, 8101, 8102, 8106, 8107 → main 8106. Sticks (Nov 22 batch): 8103, 8104, 8105 → main 8105. No Crunch photo in set. Sticks photos show hemp hearts + poppy seed topping → added to Sticks page. Product page photo frame now 3:4 portrait; card crops favor the bag contents.
- 2026-12-09 — Li's NFs landed (v1, 3 labels): Cookie Hemp+Poppy, Cookie Pumpkin+Sunflower, Sticks. Source JPGs moved images/NF/ → docs/nf/ (unpublished). Data in `_data/products.js` `nutrition[]`; rendered as HTML FDA panels by `_includes/nfp.njk` on product pages (flavor toggle on Cookie), with ingredient list + Contains line. Shared panel CSS moved from ingredients.njk to gute.css.
  - Cookie: 1 cookie (28g), 130 cal, 3g fiber, 4g protein, 0g added sugar. Flavors differ only in calcium/potassium.
  - Sticks: 3 pieces (36g), 170 cal, 6g fiber, 6g protein, 5g added sugar (dark chocolate). CONTAINS: SOY.
  - No servings-per-container on labels (pack sizes on site: cookie 4, sticks 6) — left off panels.

- 2026-12-10 — Design Studio review applied (staging): ticker → ingredient facts only; waitlist cut to name/email/zip + optional "What would you try?" (source hidden = "Waitlist"); "Belgium Dark" → "Belgian Dark" on home; lineup bullets → DM Sans sentence case; hero tagline/sub weight 500; footer text 11–12px, 75–85% opacity; IG fallback tiles → Li's real photos; `npm run photos -- instagram` outputs to images/instagram/.
- 2026-12-10 — Google Sheet "Waitlist" (1tM2ijmlkSNwzbySytGK9mFs1aWdkFCRh6SCKoiqpAEo): headers were shifted one column (no "Merch Interest" header since Aug). Rewrote A1:I1 to match the data; legacy columns marked "(legacy)". Code.gs COLUMNS updated to match. Live sheet has NO "Kit Sync" column → the Kit-forwarding Code.gs was never deployed to Apps Script.
- Open: homepage block order (A designer / B product-first / C story-first shown); Function page merge vs park; main + second tagline; brand spelling "Gute Cookie" vs "GÜTE"; em-dash sweep; AI-feel template cleanup (italic headings, eyebrow labels); orphaned js/i18n*.js still in repo.

- 2026-12-11 — Order Now flow requested (replaces pre-order). Inputs: products Crunch Belgian, Gute Cookie, Sticks, Holiday box; prices from Strategist Dec 10 rec ($5 / $8 / $7 / $34, test-dependent); selected NJ counties (TBD which); 48h unpaid hold; weekly cap (number TBD); Venmo @gutefoods, Zelle contact@thegutecompany.com / 732-319-2899; hand delivery within 2 weeks of payment. Mockup delivered (outputs/order-flow-mockup.html): form → on-screen order # + Venmo/Zelle → email → Apps Script Orders tab, mark Paid → auto "payment received" email, 48h auto-release. Waiting on pick + open inputs.

- 2026-12-11 — Order Now built (staging), mockup approved. Homepage #order section (replaces pre-order/waitlist; #reserve anchor kept; waitlist now only for out-of-area/cap-full), `_data/shop.js` (items, prices, counties, payment), `js/order.js` (steppers, validation, text/plain POST for readable JSON, staging → fake GUTE-TEST), Code.gs rewrite (action:"order" → validate, server-side pricing, LockService, weekly cap by week key, ORDER_SEQ → GUTE-1001+, Orders tab w/ Status dropdown, confirmation + team alert emails via MailApp, installable onEdit Paid → paid email + deliver-by, hourly releaseUnpaid after 48h). google-apps-script/ORDERS_SETUP.md. All CTAs → "Order now →" /#order; Sticks status → New.
- Placeholders to confirm: counties (Essex, Hudson, Passaic, Morris, Union), WEEKLY_CAP 40 packs (box = 6), prices $5/$8/$7/$34, free delivery. Live form needs Code.gs pasted + installTriggers + new deployment version BEFORE staging→main.
- Note: ingredients.njk was modified on disk by another session during this task.

## Decisions
- 2026-12-08 — Claims: Approved Claims list is not a blocker; keep claims, cover with a disclaimer (footer, site-wide).

## Open items
1. Claims cleanup vs Approved Claims (hub-compliance, still DRAFT): keto, GLP-1, low-FODMAP, low glycemic, organic, gut-health effects, sustainable (Never); gram counts, NFP, gluten-free, 1 GÜTE comparisons (Hold); "Formulated Without Major Allergens" → "no top 9 allergens" (D only); Sticks "no peanuts or tree nuts" (Hold).
2. COGS (Low FODMAP Blueberry Regular Chocolate, Dec 3): serving 45.2 g vs site ~42 g; fiber estimate ~6–7 g vs 10 g; NFP needs recalculation; Quinoa row names amaranth product; no lemon/cranberry tabs.
3. New SKUs: Sticks name (Content Studio); cookie/sticks NFP; Claude Design mockups for product pages (built before mockup rule).
4. Photos: cookie, sticks, apple-fiber.jpg (from Li).

- 2026-12-12 — Order backend live: Code.gs pasted, installTriggers run, deployment updated (same URL). Endpoint answers "GÜTE endpoint is live."; testOrder confirmation email received. Counties + WEEKLY_CAP still placeholders.
- 2026-12-12 — Glare-free product photos (Drive "Product Photo": Gute-Cookie_/GUTE-Sticks_product-photo_enhanced_v1.jpg) → images/products/cookie-enhanced-v1.jpg, sticks-enhanced-v1.jpg. Used on product pages, order form, and home IG carousel fallback (+ gute-seal.jpg). Old glare shots img-8100…8107 removed from the site (originals stay in Drive).

- 2026-12-27 — STAGING, awaiting Benson's review: home bar illustration split into three product sections (#crunch / #cookie / #sticks) with a jump strip; new drawings in `_includes/art-cookie.njk`, `art-sticks.njk`; Cookie/Sticks numbers come from Li's v1 panels. Protein comparison adds dairy milk, tofu, edamame, chickpeas, almond milk (approximate, portions matched to 6g).
- 2026-12-28 — STAGING, awaiting review (replaces the Dec 27 stacked sections: too long on iOS, home lost focus). Home = hero → tabbed lineup (Crunch / Cookie / Sticks, `/#cookie` + `/#sticks` open a tab) → order → Instagram. New drawings `_includes/art-{crunch,cookie,sticks}.njk`. "Same core. Two chocolates." moved to the Crunch product page (`_includes/crunch-tiers.njk`); "Same core. New shapes." cards removed from home (same cards are on /products.html). Products page gets a "Find your GÜTE" comparison table.
- 2026-12-28 — STAGING: Crunch pieces are now "bars" (Benson); Sticks stay "sticks". 1 serving = 1 pack = 2 bars (about 42g), so "per bar" nutrition figures became "per serving" (EN/ES/ZH). Holiday box = 12 Crunch bars (6 packs; confirmed by Benson Dec 28). `Code.gs` item names changed too: re-paste + new deployment version needed when this goes live.
- 2026-12-29 — `main` protected by a GitHub ruleset: no direct pushes, force-pushes or deletion. Going live = Claude opens a staging → main PR and merges it, only when Benson says "push to main". Grok works through PRs into staging.
- 2026-12-29 — STAGING MOCKUP, not decided: Share Box flavor picker in the order form (`_includes/share-box.njk`, settings `shareBoxDraft` in `_data/shop.js`). Rendered only when SITE_ENV=staging, so merging to main does not publish it. Before it can go live: final flavors, Code.gs must accept and email the picks, box label + flavor card, photo reshoot, and flavor copy on the other pages.
- 2026-12-29 — Netlify free credits ran out (15 per production deploy; staging was set as the production branch, so each push cost 15). Fix: Netlify production branch → `main` (never built there, see `netlify.toml`), `staging` → free branch deploy at https://staging--gute-site.netlify.app. The old gute-site.netlify.app URL stays on the Dec 28 version. Branch setting changed by Benson on Dec 29.
- 2026-12-29 — STAGING: box named The Güte Dozen (Benson). Flavor picks now travel with the order: `boxPicks` → Code.gs checks 12 bars in pairs, then lists them in the Orders tab, customer email and team alert. Code.gs is NOT redeployed yet; do that before the picker goes live (orders without picks still work as Holiday box). Open: different mixes per box, label, flavor card, photo.
- 2026-12-29 — STAGING flavors (Benson): Cranberry stays a regular flavor for now (2-pack and box). Strawberry is the Valentine's launch, box only until Cranberry is retired. Lemon stays box only.
- Workflow (Benson, Dec 27): push to `staging` only unless he says "push to main".

## Future web dev options (parked, Dec 12 — not scheduled)

### Internal order notifications (push to Benson's + Li's iPhones)
Hook point: `sendTeamAlert()` in Code.gs (~10 lines via UrlFetchApp). Keep push text minimal: order #, total, county — no names/addresses.
- **Pushover** (recommended) — $5 one-time per user (iOS); private, delivery group for both, custom sounds, Time-Sensitive (breaks through Focus), emergency priority that repeats until acknowledged.
- **ntfy** — free, 5-minute setup; both subscribe to one topic in the iOS app. Public server: anyone who guesses the topic can read it → long random topic + minimal text.
- **Telegram group bot** — free; shared thread for "I've got this one"; could later accept `/paid 1042` to update the sheet.
- **Email baseline** — add Li to `NOTIFY_TO`; VIP / high-priority notifications in iOS Mail or Gmail.
- Skip: Twilio SMS (US A2P 10DLC registration, per-message cost), iMessage (no API), Sheets change notifications (slow, email-based).
- Events worth a push: new order; unpaid at 24h (nudge); order released; weekly cap at 80% / low stock; optional "marked Paid by X" so payments aren't chased twice.

### Sales / inventory on the same Sheet + Apps Script workflow
- **Inventory tab** — on-hand per SKU, reorder point, batch dates. Under the existing order lock: reserve stock on order, return it on Released, deduct for good on Delivered.
- **Live stock on the site** — site fetches stock from the script; "Sold out" / "3 left" per item; replaces the fixed WEEKLY_CAP.
- **Batches tab** — bake date, yield, best-by → traceability (cottage food) and oldest-batch-first fulfilment.
- **Weekly digest** — Monday time trigger: units by product, revenue, unpaid, low stock.
- **Pop-up sales** — phone form / tab that deducts from the same stock.
- Limits: MailApp ~100 emails/day, manual Venmo/Zelle matching, no cards, concurrent sheet edits. Rough trigger to move to Square/Shopify (keep the Sheet for reporting): ~50+ orders/week, or card payments / shipping.
- Suggested first step when ready: Inventory tab + "Sold out" display.
