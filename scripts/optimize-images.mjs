/**
 * Static-hosting image pipeline (runs before `next build` / `next dev`).
 *
 * cPanel/Apache cannot run the Next.js image optimizer, so we pre-generate
 * responsive WebP variants for every raster image in /public/image and
 * /public/assets and write a manifest. The custom next/image loader
 * (app/lib/image-loader.ts) maps each srcset width to the nearest variant.
 *
 * - Originals are never modified (authentic photographs are preserved).
 * - Output: /public/_img/<path>-<width>.webp  (git-ignored, regenerated)
 * - Manifest: app/lib/image-manifest.json     (committed, used by the loader)
 * - Incremental: a variant is only rebuilt when the source is newer.
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const OUT = path.join(PUBLIC, "_img");
const MANIFEST = path.join(ROOT, "app/lib/image-manifest.json");
const SOURCE_DIRS = ["image", "assets"];
const WIDTHS = [384, 640, 828, 1080, 1440];
const QUALITY = 78;
const RASTER = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "favicon" || e.name === "_img") continue;
      walk(full, files);
    } else if (RASTER.has(path.extname(e.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

const manifest = {};
let generated = 0;
let skipped = 0;
let bytesIn = 0;
let bytesOut = 0;

for (const dir of SOURCE_DIRS) {
  for (const file of walk(path.join(PUBLIC, dir))) {
    const rel = "/" + path.relative(PUBLIC, file).split(path.sep).join("/");
    const meta = await sharp(file).metadata();
    const srcW = meta.width ?? 0;
    const srcH = meta.height ?? 0;
    const srcStat = fs.statSync(file);
    bytesIn += srcStat.size;
    const base = rel.replace(/\.[^.]+$/, "");
    const widths = WIDTHS.filter((w) => w < srcW);
    // Always provide one variant at (at most) the original width.
    widths.push(Math.min(srcW, WIDTHS[WIDTHS.length - 1]));
    const unique = [...new Set(widths)].sort((a, b) => a - b);
    for (const w of unique) {
      const outFile = path.join(OUT, `${base}-${w}.webp`);
      if (fs.existsSync(outFile) && fs.statSync(outFile).mtimeMs >= srcStat.mtimeMs) {
        skipped++;
        bytesOut += fs.statSync(outFile).size;
        continue;
      }
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toFile(outFile);
      bytesOut += fs.statSync(outFile).size;
      generated++;
    }
    manifest[rel] = { w: srcW, h: srcH, widths: unique };
  }
}

// Prune variants whose source image no longer exists (e.g. archived images).
const expected = new Set(
  Object.entries(manifest).flatMap(([rel, m]) => m.widths.map((w) => path.join(OUT, `${rel.replace(/\.[^.]+$/, "")}-${w}.webp`)))
);
let pruned = 0;
for (const f of walk(OUT)) {
  if (!expected.has(f)) {
    fs.unlinkSync(f);
    pruned++;
  }
}
if (pruned) console.log(`[images] removed ${pruned} stale variants`);

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
console.log(
  `[images] ${Object.keys(sorted).length} sources, ${generated} variants generated, ${skipped} up to date. ` +
    `Originals ${(bytesIn / 1e6).toFixed(1)} MB -> variants ${(bytesOut / 1e6).toFixed(1)} MB (all widths).`
);
