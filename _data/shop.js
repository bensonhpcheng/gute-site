/* ─────────────────────────────────────────────────────────────
   _data/shop.js — Order Now settings for the website.
   KEEP IN SYNC with ITEMS / COUNTIES in google-apps-script/Code.gs.
   The script re-prices every order itself, so the site total is
   only for display.
   ───────────────────────────────────────────────────────────── */
module.exports = {
  endpoint:
    "https://script.google.com/macros/s/AKfycbwgTJzFmntUlEjXPv_T_JbAdCuCw-LJnR31Wqsx35fXEX9x4aoEBQuzh-Mlhkzn8c9-/exec",

  // sku must match ITEMS keys in Code.gs
  items: [
    { sku: "crunch", name: "GÜTE Crunch · Belgian", detail: "2 bars · Lemon, Blueberry or Cranberry", price: 5,  image: "/images/products/crunch-pair.jpg" },
    { sku: "cookie", name: "Gute Cookie",           detail: "4-pack · Hemp + Poppy or Pumpkin + Sunflower", price: 8, image: "/images/products/cookie-enhanced-v1.jpg" },
    { sku: "sticks", name: "Sticks",                detail: "6-pack · hemp + poppy topping", price: 7,  image: "/images/products/sticks-enhanced-v1.jpg" },
    { sku: "box",    name: "Holiday box",           detail: "12 Crunch bars · gift-ready", price: 34, image: "" },
  ],

  // DRAFT, staging builds only (not decided): The Güte Dozen, a pick-your-own box.
  // Changes the matching rows above on the preview. The live build ignores it.
  // Flavor ids must match BOX_FLAVORS in Code.gs. Redeploy Code.gs before this goes live.
  shareBoxDraft: {
    rows: {
      crunch: { detail: "2 bars · Original, Blueberry or Cranberry" },
      box:    { name: "The Güte Dozen", detail: "Pick your 12 Crunch bars", image: "/images/products/share-box-open.jpg" },
    },
    // mix = bars in the ready-made box. Bars are picked in pairs, 12 in total.
    // tag = pill under the name (box-only flavors).
    flavors: [
      { id: "original",   letter: "O", name: "Original",   note: "Flaky sea salt", mix: 2 },
      { id: "blueberry",  letter: "B", name: "Blueberry",  note: "Freeze-dried blueberry", mix: 2 },
      { id: "cranberry",  letter: "C", name: "Cranberry",  note: "Freeze-dried cranberry", mix: 2 },
      { id: "strawberry", letter: "S", name: "Strawberry", tag: "Valentine's launch", mix: 4 },
      { id: "lemon",      letter: "L", name: "Lemon",      tag: "Only in the box", mix: 2 },
    ],
  },

  counties: ["Essex", "Hudson", "Passaic", "Morris", "Union"], // PLACEHOLDER — confirm
  holdHours: 48,
  deliverDays: 14,
  venmo: "gutefoods",
  zelle: "contact@thegutecompany.com or 732-319-2899",
};
