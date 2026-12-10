import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Demo mode: keep everything out of search engines.
  if (site.demoMode) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    // Do not block filtered URLs here: they carry canonical tags and crawlers must be able to read them.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/search"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
