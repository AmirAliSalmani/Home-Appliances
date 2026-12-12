#!/usr/bin/env node
/**
 * Usage: node scripts/make-og-image.mjs
 * Draws the default social-sharing card (1200 x 630) from the shop name and tagline in src/lib/site.ts, using the site's own
 * fonts, and writes public/og-default.png. A real browser does the lettering, so Persian is shaped correctly.
 */
import { chromium } from "playwright";
import { site } from "../src/lib/site.ts";

const fonts = new URL("../public/fonts/", import.meta.url);
const html = `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><style>
@font-face{font-family:E;src:url(${new URL("Estedad-subset.woff2", fonts)}) format("woff2");font-weight:100 900}
@font-face{font-family:V;src:url(${new URL("Vazirmatn-subset.woff2", fonts)}) format("woff2");font-weight:100 900}
html,body{margin:0;width:1200px;height:630px;background:#14181b;color:#f1f3f2;font-family:V}
main{box-sizing:border-box;height:630px;padding:72px 88px;display:grid;align-content:space-between}
.dial{width:96px;height:96px;border-radius:50%;border:6px solid #2dd4bf;position:relative}
.dial::after{content:"";position:absolute;inset-block-start:10px;inset-inline-start:50%;width:6px;height:34px;background:#2dd4bf;border-radius:3px;transform-origin:bottom;transform:rotate(35deg)}
h1{margin:0;font:800 132px/1.2 E}
p{margin:0;font-size:42px;color:#c4ccd0}
</style><main><div class="dial"></div><div><h1>${site.name}</h1><p>${site.tagline}</p></div></main>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL("../public/og-default.png", import.meta.url).pathname });
await browser.close();
console.log("public/og-default.png written");
