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

  counties: ["Essex", "Hudson", "Passaic", "Morris", "Union"], // PLACEHOLDER — confirm
  holdHours: 48,
  deliverDays: 14,
  venmo: "gutefoods",
  zelle: "contact@thegutecompany.com or 732-319-2899",
};
