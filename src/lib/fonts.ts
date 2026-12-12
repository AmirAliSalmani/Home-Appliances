import { preload } from "react-dom";

/**
 * Asks the browser to fetch the two subset fonts at once. Call it from the first block of a page: the headline is the
 * largest text, and a late font swap would move it and everything below.
 */
export function preloadSiteFonts() {
  preload("/fonts/Estedad-subset.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/Vazirmatn-subset.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
}
