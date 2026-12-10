/* ─────────────────────────────────────────────────────────────
   prep-photos.js — turn phone photos into web-ready images.

   1. Drop originals (HEIC/JPG/PNG, straight from iPhone/Drive) into
      photos-inbox/   (git-ignored, never published)
   2. Run:  npm run photos
   3. Web versions land in images/products/<name>.jpg
      (max 1600px wide, ~80% JPEG quality, usually 150–400 KB)

   Already-processed files are skipped. Originals are left untouched.
   ───────────────────────────────────────────────────────────── */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const INBOX = path.join(ROOT, "photos-inbox");
// Output folder: images/products by default, or pass a name:
//   npm run photos -- instagram   → images/instagram/ (feeds the IG carousel)
const OUT = path.join(ROOT, "images", process.argv[2] || "products");
const MAX_W = 1600;

(async () => {
  let heicConvert, sharp;
  try {
    heicConvert = require("heic-convert");
    sharp = require("sharp");
  } catch (e) {
    console.warn("[photos] Missing tools. Run via: npm run photos");
    return;
  }

  if (!fs.existsSync(INBOX)) {
    fs.mkdirSync(INBOX);
    console.log("[photos] Created photos-inbox/. Put your photos in it and run again.");
    return;
  }
  fs.mkdirSync(OUT, { recursive: true });

  const files = fs.readdirSync(INBOX).filter((f) => /\.(heic|heif|jpe?g|png)$/i.test(f));
  if (!files.length) return console.log("[photos] photos-inbox/ is empty.");

  let done = 0;
  for (const file of files) {
    const base = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const outPath = path.join(OUT, base + ".jpg");
    if (fs.existsSync(outPath)) { console.log(`[photos] skip ${file} (exists)`); continue; }
    try {
      let input = fs.readFileSync(path.join(INBOX, file));
      if (/\.(heic|heif)$/i.test(file)) {
        input = Buffer.from(await heicConvert({ buffer: input, format: "JPEG", quality: 1 }));
      }
      await sharp(input)
        .rotate() // respect phone orientation
        .resize({ width: MAX_W, withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true })
        .toFile(outPath);
      const kb = Math.round(fs.statSync(outPath).size / 1024);
      console.log(`[photos] ${file} -> ${path.relative(ROOT, outPath)} (${kb} KB)`);
      done++;
    } catch (err) {
      console.error(`[photos] failed on ${file}: ${err.message}`);
    }
  }
  console.log(`[photos] Done. ${done} new image(s) in ${path.relative(ROOT, OUT)}/.`);
})();
