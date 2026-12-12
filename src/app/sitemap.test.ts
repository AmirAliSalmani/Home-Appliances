import { describe, expect, it } from "vitest";
import { guides } from "@/lib/guides";
import { listAllProducts, listCategories } from "@/lib/catalog";
import sitemap from "./sitemap";

const paths = sitemap().map((e) => new URL(e.url).pathname);

describe("sitemap", () => {
  it("lists every product, category, guide and tool exactly once", () => {
    for (const p of listAllProducts()) expect(paths).toContain(`/product/${p.slug}`);
    for (const c of listCategories()) expect(paths).toContain(`/category/${c.slug}`);
    for (const g of guides) expect(paths).toContain(`/guides/${g.slug}`);
    for (const t of ["/tools", "/tools/fit", "/tools/mdf", "/tools/hood", "/about", "/contact", "/guides"]) expect(paths).toContain(t);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("leaves out pages that must not be indexed", () => {
    for (const p of paths) expect(p).not.toMatch(/^\/(design|search|list|compare|api)/);
  });
});
