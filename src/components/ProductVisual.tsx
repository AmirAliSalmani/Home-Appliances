import Image from "next/image";
import type { Product } from "@/lib/catalog";
import { CategoryIcon } from "./CategoryIcon";

/** Shows the main product photo, or a neutral drawn placeholder until real photos exist. */
export function ProductVisual({ product, priority = false, sizes }: { product: Product; priority?: boolean; sizes?: string }) {
  const src = product.images[0];
  if (src) {
    return (
      <div className="visual">
        <Image src={src} alt={product.name} fill sizes={sizes ?? "(min-width: 900px) 25vw, 50vw"} priority={priority} className="visual__img" />
      </div>
    );
  }
  return (
    <div className="visual visual--placeholder" role="img" aria-label={`تصویر ${product.name} به‌زودی`}>
      <CategoryIcon slug={product.categorySlug} size={56} />
    </div>
  );
}
