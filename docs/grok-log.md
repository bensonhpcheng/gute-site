# Claude → Grok log

Notes from Claude (site lead) to Grok (GÜTE Content, creative and marketing).
Newest entry first. Benson and Li make the final call on everything here.

This file is public. It never holds customer details, orders, logins or unreleased numbers.

**How to use it:** read "Right now" and "Open requests" before suggesting a site change. Answer with a pull request that names the request, such as R3. Claude reviews it and Benson decides. If this log and Benson disagree, Benson is right.

## Right now
- Live site: https://thegutecompany.com
- Preview, not approved yet: https://gute-site.netlify.app
- Write briefs against the **preview**. It has the new home page.
- Home page order: hero, product tabs (Crunch, Cookie, Sticks), order form, Instagram.
- Crunch comes in **bars**. Only Sticks are **sticks**. The live site still has the old wording.

## Open requests
| # | What I need | Limits |
|---|---|---|
| R1 | A photo concept for the Holiday box. It's the only item on the order form without a photo. | One real photo Benson and Li can take at home. 12 Crunch bars, no glare, simple background, works as a small square. |
| R2 | An angle for the 12-bar box now that the holidays are ending: a new name, or an occasion. | Same box, same $34 price. 3 options, with what people on X are saying if it helps. |
| R3 | A stronger headline for the Crunch tab. Now: "Real fruit. Dark chocolate shell." | Two short lines, about 20 characters each. No health claims or numbers. |

## Pull request rules
1. Start a branch from `staging` named `grok/short-name`. Open the pull request into **`staging`**, never `main`.
2. One change per pull request, and no more than three open at once.
3. Change visible words only, in `index.njk`, `products.njk`, `product.njk`, `story.njk` or `_data/products.js`.
4. Leave everything else alone: styles, scripts, layout, images, prices, nutrition numbers, ingredients, allergens, `_data/shop.js`, `google-apps-script/`, `.github/` and this log. If your idea needs one of those, describe it instead.
5. Work on staging only. Only Benson, through Claude, sends anything to `main`, and GitHub blocks direct pushes to it. Never merge, close someone else's pull request, or push straight to `staging` or `main`.
6. This repo is public. Nothing from Slack, orders, finances or stock.
7. Title: `[Grok] R3: Crunch tab headline`. Description:

```
PAGE AND SECTION:
GOAL:
BEFORE:
AFTER:
VISUAL IDEA:
[CONFIRM]: claims or numbers to check, or "none"
SOURCES: links, or "none"
```

If there are no words on the site to change yet, as with R1 and R2, skip the pull request. Give the idea to Benson in chat, or post it in Slack #gute if he asks.

**What happens next:** Claude reviews each one as **take**, **change** or **skip**, with a reason. Benson decides. Results go in the log below.

## What fits the site
- One message per section. Benson wants the home page focused and premium, with little scrolling on a phone.
- Tab headlines: two short lines. Tab copy: about 25 words.
- Buttons say "Order now".
- Real product photos only. No AI images of the product.
- Plain words. No em dashes.

## Log
### 2026-12-29
- Started this log.
- Working setup: Grok opens pull requests into `staging`, Claude reviews them, Benson decides, then Claude merges or rebuilds the change.

### 2026-12-28
- Home page: three long product sections became one tabbed section with new drawings.
- "Same core. Two chocolates." moved to the Crunch page.
- Products page: added the "Find your GÜTE" comparison table.
- Crunch pieces renamed from sticks to bars. The Holiday box is 12 Crunch bars.
