#!/usr/bin/env node
/**
 * Usage: node scripts/import-catalog.mjs <products.csv> [--write]
 * Reads the shop's spreadsheet (saved as CSV), prints every problem, and with --write replaces src/data/catalog.generated.json.
 * Nothing is written when there is any error. Warnings never block.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { importCatalog, formatIssues } from "../src/lib/import/catalog-import.ts";
import { categories } from "../src/data/sample-catalog.ts";

const [file, flag] = process.argv.slice(2);
if (!file) {
  console.error("Usage: node scripts/import-catalog.mjs <products.csv> [--write]");
  process.exit(2);
}
const imagesDir = new URL("../catalog/images/", import.meta.url);
const knownImages = new Set(existsSync(imagesDir) ? readdirSync(imagesDir) : []);
const { products, issues } = importCatalog(readFileSync(file, "utf8"), categories, { knownImages });

if (issues.length) console.log(formatIssues(issues));
const errors = issues.filter((i) => i.level === "error").length;
console.log(`\n${products.length} محصول آماده، ${errors} خطا، ${issues.length - errors} هشدار.`);
if (errors > 0) {
  console.log("به‌دلیل خطا چیزی نوشته نشد. فایل را اصلاح و دوباره اجرا کنید.");
  process.exit(1);
}
if (flag === "--write") {
  writeFileSync(new URL("../src/data/catalog.generated.json", import.meta.url), JSON.stringify({ products }, null, 2) + "\n");
  console.log("src/data/catalog.generated.json نوشته شد.");
} else {
  console.log("برای نوشتن، دوباره با --write اجرا کنید.");
}
