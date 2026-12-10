import type { NextConfig } from "next";

/**
 * Notes for deployment inside Iran:
 * - `standalone` output lets us run `node server.js` on a plain VPS, no vendor platform needed.
 * - We never load anything from a third-party origin (fonts, scripts, analytics) on first load.
 *   See docs/iran-constraints.md.
 */
const nextConfig: NextConfig = {
  output: "standalone",
  // Lets CI build a second, indexable copy (DEMO_MODE=false) for Lighthouse next to the demo build used by e2e tests.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Image pipeline decision (docs/images.md): local files only, modern formats first, long-lived cache.
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1600],
    imageSizes: [64, 128, 256, 384],
    qualities: [70, 82],
    minimumCacheTTL: 31_536_000,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
