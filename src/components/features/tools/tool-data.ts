import type { Product } from "@/lib/catalog";
import { suctionOf } from "@/lib/tools/hood";
import type { ToolProduct } from "./tool-types";

/** Reduces catalogue products to what a tool needs in the browser. */
export function toToolProduct(p: Product): ToolProduct {
  return {
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    brand: p.brand,
    categorySlug: p.categorySlug,
    priceToman: p.priceToman,
    availability: p.availability,
    widthCm: p.dimensions?.widthCm,
    depthCm: p.dimensions?.depthCm,
    heightCm: p.dimensions?.heightCm,
    suction: p.categorySlug === "hoods" ? suctionOf(p) : undefined,
  };
}
