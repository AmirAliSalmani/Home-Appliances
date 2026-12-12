#!/usr/bin/env node
/**
 * Usage: node scripts/build-images.mjs
 * Reads master photos from catalog/images, named <SKU>-<n>.jpg (or .png/.webp), and writes web versions to
 * public/products/<SKU>/<SKU>-<n>.webp: at most 2000 px on the long edge, quality 82, metadata removed.
 * A photo with a long edge under 1200 px is reported and skipped, so a blurry picture never reaches the site.
 */
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const MIN_EDGE = 1200;
const MAX_EDGE = 2000;
const src = new URL("../catalog/images/", import.meta.url).pathname;
const out = new URL("../public/products/", import.meta.url).pathname;

if (!existsSync(src)) {
  console.error("پوشه‌ی catalog/images پیدا نشد.");
  process.exit(2);
}
let done = 0;
let skipped = 0;
for (const file of readdirSync(src).sort()) {
  const m = /^(.+)-(\d+)\.(jpe?g|png|webp)$/i.exec(file);
  if (!m) {
    if (!file.startsWith(".")) console.log(`نادیده گرفته شد (نام باید <کد کالا>-<شماره>.jpg باشد): ${file}`);
    continue;
  }
  const [, sku, n] = m;
  const img = sharp(join(src, file));
  const { width = 0, height = 0 } = await img.metadata();
  if (Math.max(width, height) < MIN_EDGE) {
    console.log(`رد شد، کوچک‌تر از ${MIN_EDGE} پیکسل (${width}×${height}): ${file}`);
    skipped++;
    continue;
  }
  mkdirSync(join(out, sku), { recursive: true });
  await img.rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(out, sku, `${sku}-${n}.webp`));
  done++;
}
console.log(`${done} عکس ساخته شد، ${skipped} رد شد.`);
