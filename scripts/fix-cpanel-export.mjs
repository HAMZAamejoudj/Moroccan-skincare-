/**
 * cPanel/Apache often blocks folders named "_next".
 * Rename to "next" and rewrite references in the static export.
 */
import fs from "fs";
import path from "path";

const OUT_DIR = path.join(process.cwd(), "out");
const FROM = "_next";
const TO = "next";

const TEXT_EXTENSIONS = new Set([
  ".html",
  ".js",
  ".css",
  ".json",
  ".txt",
  ".map",
  ".webmanifest",
]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === FROM && path.dirname(full) === OUT_DIR) continue;
      walk(full, files);
    } else {
      files.push(full);
    }
  }
  return files;
}

function patchFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!TEXT_EXTENSIONS.has(ext)) return;

  const original = fs.readFileSync(filePath, "utf8");
  const updated = original.replaceAll("/_next/", `/${TO}/`);
  if (updated !== original) {
    fs.writeFileSync(filePath, updated, "utf8");
  }
}

const fromDir = path.join(OUT_DIR, FROM);
const toDir = path.join(OUT_DIR, TO);

if (!fs.existsSync(fromDir)) {
  console.warn(`[cpanel-fix] No ${FROM} folder in out/ — skipping.`);
  process.exit(0);
}

if (fs.existsSync(toDir)) {
  fs.rmSync(toDir, { recursive: true, force: true });
}

fs.renameSync(fromDir, toDir);

const nextHtaccess = `# Allow Next.js static assets on restrictive hosts
Options -Indexes
<IfModule mod_authz_core.c>
  Require all granted
</IfModule>
`;
fs.writeFileSync(path.join(toDir, ".htaccess"), nextHtaccess, "utf8");

for (const file of walk(OUT_DIR)) {
  patchFile(file);
}

console.log(`[cpanel-fix] Renamed /${FROM}/ → /${TO}/ and updated references.`);

// ---------------------------------------------------------------------------
// Static export uses a single root layout, so every page is emitted with
// <html lang="en">. Rewrite lang/dir per locale folder so French, Arabic (RTL)
// and Spanish pages declare the correct language before any JavaScript runs.
// ---------------------------------------------------------------------------
const LOCALES = { en: "ltr", fr: "ltr", ar: "rtl", es: "ltr" };
let langFixed = 0;
for (const [loc, dir] of Object.entries(LOCALES)) {
  const locDir = path.join(OUT_DIR, loc);
  if (!fs.existsSync(locDir)) continue;
  for (const file of walk(locDir)) {
    if (!file.endsWith(".html")) continue;
    const html = fs.readFileSync(file, "utf8");
    const updated = html.replace(/<html([^>]*?)\slang="[^"]*"/, `<html$1 lang="${loc}" dir="${dir}"`);
    if (updated !== html) {
      fs.writeFileSync(file, updated, "utf8");
      langFixed++;
    }
  }
}
console.log(`[cpanel-fix] Set <html lang/dir> on ${langFixed} localized pages.`);
