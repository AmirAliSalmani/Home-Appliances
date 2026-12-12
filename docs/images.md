# Image pipeline decision

Decided in phase R2, configured in `next.config.ts`. Applies to product photos, shop photos and finish swatches.

- **Local files only.** Images live in `public/` (later `public/products/<code>/`) and are served by our own server. No third-party image CDN at launch (see `iran-constraints.md`).
- **Component:** `next/image` everywhere, with explicit `width` and `height` (or `fill` plus an aspect-ratio box), so nothing shifts.
- **Formats:** AVIF first, WebP second, JPEG as the source and last fallback (`images.formats`).
- **Sizes:** device widths 360, 414, 640, 768, 1024, 1280, 1600; fixed sizes 64, 128, 256, 384. Qualities 70 (default) and 82 (gallery and zoom).
- **Caching:** optimised variants are cached for a year (`minimumCacheTTL`); file names include the product code so a replaced photo gets a new URL.
- **LCP image:** the first product image and the hero are the only images with `priority` (preloaded, `fetchpriority="high"`); all others are lazy.
- **Placeholders:** a small blurred placeholder per image (generated at import time) so the layout is calm while loading.
- **Source files:** master images are 2400 px, 1:1 plus a 4:5 crop, as in `imagery.md`. Masters are kept out of `public/` (they are large) and the importer produces the web variants.
- **Alt text:** every product image has Persian alt text describing what it shows; decorative images use `alt=""`.
- **Done (R10):** `npm run catalog:images` converts masters to WebP at up to 2000 px and refuses photos under 1200 px. `next/image` still makes the smaller AVIF and WebP sizes on the first request and caches them for a year. Blur placeholders and a pre-generated size ladder are left until the real photos show whether they are needed.
