// Converts images to WebP for a project's gallery. Run with
// `pnpm images <slug> <file…>`.
//
// Each file is resized to at most MAX_WIDTH wide (never upscaled), written to
// public/work/<slug>/<name>.webp, and listed in a YAML `images:` stub on stdout,
// ready to paste into content/work/<slug>.md. Replace every TODO alt text.
import { mkdirSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const MAX_WIDTH = 2400;
const QUALITY = 85;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [slug, ...files] = process.argv.slice(2);

if (!slug || files.length === 0) {
  console.error("Usage: pnpm images <slug> <file…>");
  process.exit(1);
}
if (!SLUG.test(slug)) {
  console.error(
    `"${slug}" isn't a valid slug: use lowercase words and dashes.`,
  );
  process.exit(1);
}

// "Screen Shot 2024-01-02 at 10.00.png" → "screen-shot-2024-01-02-at-10-00"
const toName = (file) =>
  basename(file, extname(file))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const outDir = join(root, "public/work", slug);
mkdirSync(outDir, { recursive: true });

const lines = ["images:"];
for (const file of files) {
  const name = toName(file);
  const out = join(outDir, `${name}.webp`);
  const info = await sharp(file)
    .rotate() // apply EXIF orientation
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(out);
  console.error(
    `${file} → public/work/${slug}/${name}.webp (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`,
  );
  lines.push(`  - src: /work/${slug}/${name}.webp`, "    alt: TODO");
}

console.log(lines.join("\n"));
