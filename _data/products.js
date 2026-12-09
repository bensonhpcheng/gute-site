/* ─────────────────────────────────────────────────────────────
   _data/products.js
   One source of truth for every GÜTE product. The Products page
   (/products.html) and each product page (/products/<slug>.html)
   are generated from this list — to add or edit a product, change
   it here only.

   status:  "available" | "new" | "coming"
   Claims:  keep numbers (fiber, protein, calories) OUT of a product
            until it has a calculated nutrition panel.
   ───────────────────────────────────────────────────────────── */
module.exports = [
  {
    slug: "crunch",
    name: "GÜTE Crunch",
    status: "available",
    statusLabel: "At our pop-ups",
    pack: "2 sticks per pack",
    tagline: "Ancient-grain core. Fruit dusting. Dark chocolate shell.",
    metaDescription:
      "GÜTE Crunch: an ancient-grain, six-fiber core dusted with fruit and enrobed in dark chocolate. Two chocolates, three flavors.",
    summary:
      "The original. A baked ancient-grain core with pea and rice protein and six dietary fibers, dusted with fruit powder and enrobed in dark chocolate. Choose 72% Belgian dark or 70% Just Date dark chocolate.",
    image: "/images/pageHeaders/7435.jpg",
    flavors: [
      { name: "Lemon", note: "Dehydrated lemon juice" },
      { name: "Blueberry", note: "Freeze-dried blueberry" },
      { name: "Cranberry", note: "Freeze-dried cranberry" },
    ],
    highlights: [
      "Two chocolates: 72% Belgian dark or 70% Just Date (sweetened with dates)",
      "Seven ancient grains and seeds",
      "Pea + rice protein",
      "Six dietary fibers",
      "Baked, never fried",
    ],
    inside: [
      { label: "Core", detail: "Oat, millet, sorghum, quinoa, teff, chia and flax. Pea and rice protein. Oat bran, green banana, cassava, acacia, apple and psyllium fiber." },
      { label: "Fruit coat", detail: "Freeze-dried blueberry or cranberry, or dehydrated lemon juice." },
      { label: "Shell", detail: "72% Belgian dark chocolate, or 70% Just Date dark chocolate." },
    ],
    nfp: "Nutrition panels for both chocolates are on the Ingredients page.",
    links: [
      { href: "/ingredients.html", label: "Every ingredient, explained" },
      { href: "/function.html", label: "What it's built to do" },
    ],
  },
  {
    slug: "cookie",
    name: "Gute Cookie",
    status: "new",
    statusLabel: "New",
    pack: "4 cookies per pack",
    tagline: "The GÜTE core, baked into a cookie. Sweetened only with dates.",
    metaDescription:
      "Gute Cookie: the GÜTE ancient-grain, six-fiber core baked into a seeded cookie, sweetened only with dates. Two flavors.",
    summary:
      "Same ancient-grain core as GÜTE Crunch, with pea and rice protein and all six fibers, baked into a cookie with olive oil and coconut oil. The only sweetener is date powder. Topped with seeds, in two flavors.",
    image: "/images/products/img-8106.jpg",   // Li, Dec 5 batch (alts: img-8100/8101/8102/8107)
    flavors: [
      { name: "Hemp + Poppy", note: "Hemp hearts and poppy seeds" },
      { name: "Pumpkin + Sunflower", note: "Pumpkin and sunflower seeds" },
    ],
    highlights: [
      "Sweetened only with dates",
      "Same core as GÜTE Crunch",
      "Pea + rice protein",
      "Six dietary fibers",
      "Olive oil and coconut oil",
    ],
    inside: [
      { label: "Core", detail: "Oat, millet, sorghum, quinoa, teff, chia and flax. Pea and rice protein. Oat bran, green banana, cassava, acacia, apple and psyllium fiber." },
      { label: "Sweetener", detail: "Date powder. Nothing else." },
      { label: "Fats", detail: "Extra virgin olive oil and coconut oil." },
      { label: "Seeds", detail: "Hemp hearts and poppy seeds, or pumpkin and sunflower seeds." },
    ],
    nfp: "Nutrition panel coming soon. We'll publish it once it's calculated for the final recipe.",
    links: [{ href: "/ingredients.html", label: "Meet the core ingredients" }],
  },
  {
    slug: "sticks",
    name: "GÜTE Sticks",          // working name — not final
    status: "coming",
    statusLabel: "Coming soon",
    pack: "6 sticks per pack",
    tagline: "The Crunch core, thinner and toastier, with a light chocolate coat.",
    metaDescription:
      "GÜTE Sticks: the GÜTE Crunch core in a thinner, toasty stick with a light dark-chocolate coating. Six per pack.",
    summary:
      "The GÜTE Crunch core, shaped thinner and baked for a toasty, nutty flavor, with a lighter coat of dark chocolate and a crunchy topping of hemp hearts and poppy seeds. There are no peanuts or tree nuts in the recipe.",
    image: "/images/products/img-8105.jpg",   // Li, Nov 22 batch (alts: img-8103/8104)
    flavors: [],
    highlights: [
      "Same core as GÜTE Crunch",
      "Thinner dark chocolate coating",
      "Topped with hemp hearts and poppy seeds",
      "Toasty, nutty flavor",
      "No peanuts or tree nuts in the recipe",
    ],
    inside: [
      { label: "Core", detail: "Oat, millet, sorghum, quinoa, teff, chia and flax. Pea and rice protein. Oat bran, green banana, cassava, acacia, apple and psyllium fiber." },
      { label: "Coat", detail: "A thin layer of dark chocolate." },
      { label: "Topping", detail: "Hemp hearts and poppy seeds." },
    ],
    nfp: "Nutrition panel coming soon.",
    links: [{ href: "/ingredients.html", label: "Meet the core ingredients" }],
  },
];
