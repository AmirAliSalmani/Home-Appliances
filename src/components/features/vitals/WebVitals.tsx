"use client";

import { useEffect } from "react";

/**
 * Sends Core Web Vitals from real visitors to our own endpoint. No third party, no cookies, no identifiers.
 * The library is loaded after the page is idle so it never competes with the first render.
 */
export function WebVitals() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_VITALS === "off") return;
    const start = () => {
      void import("web-vitals").then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
        const send = (metric: { name: string; value: number; rating: string; navigationType: string }) => {
          const body = JSON.stringify({
            name: metric.name,
            value: metric.value,
            rating: metric.rating,
            navigationType: metric.navigationType,
            path: location.pathname,
          });
          if (!navigator.sendBeacon?.("/api/vitals", body)) {
            void fetch("/api/vitals", { method: "POST", body, keepalive: true }).catch(() => {});
          }
        };
        onLCP(send);
        onINP(send);
        onCLS(send);
        onFCP(send);
        onTTFB(send);
      });
    };
    if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 4000 });
    else setTimeout(start, 2000);
  }, []);
  return null;
}
