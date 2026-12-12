import Image from "next/image";
import type { Product } from "@/lib/catalog";
import "./ProductVisual.css";
import { ProductIllustration } from "@/components/scenes/ProductIllustration";

/** Shows the main product photo, or a clearly labelled drawn sample until real photography exists. */
export function ProductVisual({ product, priority = false, sizes }: { product: Product; priority?: boolean; sizes?: string }) {
  const src = product.images[0];
  if (src) {
    return (
      <div className="ds-visual">
        <Image src={src} alt={product.name} fill sizes={sizes ?? "(min-width: 900px) 25vw, 50vw"} priority={priority} className="ds-visual__img" />
      </div>
    );
  }
  return (
    <div className="ds-visual ds-visual--placeholder" role="img" aria-label={`تصویر نمونه‌ی ${product.name}`}>
      <ProductIllustration product={product} />
      <span className="ds-visual__tag">تصویر نمونه</span>
    </div>
  );
}
