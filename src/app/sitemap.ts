import type { MetadataRoute } from "next";
import { listAllProducts, listCategories } from "@/lib/catalog";
import { guides } from "@/lib/guides";
import { policies } from "@/lib/policies";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/products", "/tools", "/tools/fit", "/tools/mdf", "/tools/hood", "/contact", "/about", "/guides", ...guides.map((g) => `/guides/${g.slug}`), ...policies.map((p) => `/policies/${p.slug}`)];
  return [
    ...staticPaths.map((path) => ({ url: absoluteUrl(path) })),
    ...listCategories().map((c) => ({ url: absoluteUrl(`/category/${c.slug}`) })),
    ...listAllProducts().map((p) => ({ url: absoluteUrl(`/product/${p.slug}`) })),
  ];
}
