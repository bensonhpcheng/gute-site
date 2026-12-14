/* ─────────────────────────────────────────────────────────────
   _data/products.js
   One source of truth for every GÜTE product. The Products page
   (/products.html) and each product page (/products/<slug>.html)
   are generated from this list — to add or edit a product, change
   it here only.

   status:  "available" | "new" | "coming"
   Claims:  keep numbers (fiber, protein, calories) OUT of a product
            until it has a calculated nutrition panel.
   nutrition: one entry per panel (per flavor when they differ). Values
            are copied verbatim from Li's labels — source JPGs live in
            docs/nf/ (not published). Rendered by _includes/nfp.njk.
   ───────────────────────────────────────────────────────────── */
module.exports = [
  {
    slug: "crunch",
    name: "GÜTE Crunch",
    status: "available",
    statusLabel: "Order now",
    pack: "2 sticks per pack",
    tagline: "Ancient-grain core. Fruit dusting. Dark chocolate shell.",
    metaDescription:
      "GÜTE Crunch: an ancient-grain, six-fiber core dusted with fruit and enrobed in dark chocolate. Two chocolates, three flavors.",
    summary:
      "The original. A baked ancient-grain core with pea and rice protein and six dietary fibers, dusted with fruit powder and enrobed in dark chocolate. Choose 72% Belgian dark or 70% Just Date dark chocolate.",
    image: "/images/products/crunch-cross-section.jpg",   // Dec 2026 shoot: bitten bar showing the fruit-dusted core
    gallery: [
      { src: "/images/products/crunch-cross-section.jpg", alt: "GÜTE Crunch broken open, showing the fruit-dusted ancient-grain core" },
      { src: "/images/products/crunch-wood.jpg",          alt: "A GÜTE Crunch bar in its dark chocolate shell" },
      { src: "/images/products/crunch-pair.jpg",          alt: "Two GÜTE Crunch sticks, one pack" },
      { src: "/images/products/crunch-foil.jpg",          alt: "GÜTE Crunch unwrapped from its foil" },
    ],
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
    image: "/images/products/cookie-enhanced-v1.jpg",   // glare-free edit of img-8106 (Li, Dec 5)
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
    nutrition: [
      {
        label: "Hemp + Poppy",
        source: "docs/nf/cookie-hemp-poppy-v1.jpg (Li, Dec 9, v1)",
        servingSize: "1 cookie (28g)",
        calories: 130,
        fat: ["8g", "10%"], satFat: ["3g", "15%"], transFat: "0g",
        cholesterol: ["0mg", "0%"], sodium: ["120mg", "5%"],
        carbs: ["12g", "4%"], fiber: ["3g", "11%"], sugars: "4g", addedSugars: ["0g", "0%"],
        protein: "4g",
        vitaminD: ["0mcg", "0%"], calcium: ["28mg", "2%"], iron: ["1.0mg", "6%"], potassium: ["116mg", "2%"],
        ingredients: "Date Powder, Olive Oil, Coconut Oil, Water, Oat Flour, Hemp Hearts, Pea Protein, Rice Protein, Oat Bran Fiber, Green Banana Flour, Millet Flour, Sorghum Flour, Quinoa Flour, Acacia Fiber, Soluble Tapioca Fiber, Teff Flour, Poppy Seeds, Flax Meal, Apple Fiber, Psyllium Husk, Baking Soda, Chia Flour, Salt, Baking Powder.",
      },
      {
        label: "Pumpkin + Sunflower",
        source: "docs/nf/cookie-pumpkin-sunflower-v1.jpg (Li, Dec 9, v1)",
        servingSize: "1 cookie (28g)",
        calories: 130,
        fat: ["8g", "10%"], satFat: ["3g", "15%"], transFat: "0g",
        cholesterol: ["0mg", "0%"], sodium: ["120mg", "5%"],
        carbs: ["12g", "4%"], fiber: ["3g", "11%"], sugars: "4g", addedSugars: ["0g", "0%"],
        protein: "4g",
        vitaminD: ["0mcg", "0%"], calcium: ["17mg", "2%"], iron: ["1.0mg", "6%"], potassium: ["110mg", "2%"],
        ingredients: "Date Powder, Olive Oil, Coconut Oil, Water, Oat Flour, Pea Protein, Rice Protein, Pumpkin Seeds, Sunflower Seeds, Oat Bran Fiber, Green Banana Flour, Millet Flour, Sorghum Flour, Quinoa Flour, Acacia Fiber, Soluble Tapioca Fiber, Teff Flour, Flax Meal, Apple Fiber, Psyllium Husk, Baking Soda, Chia Flour, Salt, Baking Powder.",
      },
    ],
    links: [{ href: "/ingredients.html", label: "Meet the core ingredients" }],
  },
  {
    slug: "sticks",
    name: "GÜTE Sticks",          // working name — not final
    status: "new",
    statusLabel: "New",
    pack: "6 sticks per pack",
    tagline: "The Crunch core, thinner and toastier, with a light chocolate coat.",
    metaDescription:
      "GÜTE Sticks: the GÜTE Crunch core in a thinner, toasty stick with a light dark-chocolate coating. Six per pack.",
    summary:
      "The GÜTE Crunch core, shaped thinner and baked for a toasty, nutty flavor, with a lighter coat of dark chocolate and a crunchy topping of hemp hearts and poppy seeds. There are no peanuts or tree nuts in the recipe.",
    image: "/images/products/sticks-enhanced-v1.jpg",   // glare-free edit of img-8105 (Li, Nov 22)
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
    nutrition: [
      {
        label: "GÜTE Sticks",
        source: "docs/nf/sticks-v1.jpg (Li, Dec 9, v1)",
        servingSize: "3 pieces (36g)",
        calories: 170,
        fat: ["8.5g", "11%"], satFat: ["4.5g", "23%"], transFat: "0g",
        cholesterol: ["0mg", "0%"], sodium: ["110mg", "5%"],
        carbs: ["18g", "7%"], fiber: ["6g", "21%"], sugars: "5g", addedSugars: ["5g", "10%"],
        protein: "6g",
        vitaminD: ["0mcg", "0%"], calcium: ["29mg", "2%"], iron: ["3.0mg", "15%"], potassium: ["203mg", "4%"],
        ingredients: "Dark Chocolate (Unsweetened Chocolate, Sugar, Cocoa Powder, Soy Lecithin [Emulsifier]), Oat Flour, Pea Protein, Rice Protein, Oat Bran Fiber, Green Banana Flour, Millet Flour, Quinoa Flour, Sorghum Flour, Acacia Fiber, Soluble Tapioca Fiber, Teff Flour, Hemp Hearts, Olive Oil, Flax Meal, Poppy Seeds, Psyllium Husk, Apple Fiber, Baking Soda, Chia Flour, Salt.",
        contains: "Soy.",
      },
    ],
    links: [{ href: "/ingredients.html", label: "Meet the core ingredients" }],
  },
];
