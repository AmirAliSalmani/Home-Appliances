import Link from "next/link";
import type { ReactNode } from "react";
import { PriceTag } from "@/components/ui/PriceTag";
import { StockStatus, type StockState } from "@/components/ui/StockStatus";
import "./ProductCard.css";

export type ProductCardData = {
  href: string;
  name: string;
  brand: string;
  /** One line of key facts, for example the dimensions. */
  facts?: string;
  price: number | null;
  stock: StockState;
};

type Props = {
  product: ProductCardData;
  /** The picture or illustration. It fills a fixed 4:3 frame so cards line up and nothing shifts while images load. */
  visual: ReactNode;
  /** Secondary controls (save, compare). Kept outside the link so each is its own tab stop. */
  actions?: ReactNode;
};

/**
 * A product in a grid. The whole card is one link (the name), stretched over the card with a pseudo-element, so there is
 * one tab stop and no nested interactive elements, while the action buttons sit above it.
 */
export function ProductCard({ product, visual, actions }: Props) {
  return (
    <article className="ds-product">
      <div className="ds-product__visual">{visual}</div>
      <div className="ds-product__body">
        <p className="ds-product__brand">{product.brand}</p>
        <h3 className="ds-product__name">
          <Link href={product.href} className="ds-product__link">
            {product.name}
          </Link>
        </h3>
        {product.facts && <p className="ds-product__facts">{product.facts}</p>}
        <div className="ds-product__foot">
          <PriceTag amount={product.price} />
          <StockStatus state={product.stock} />
        </div>
      </div>
      {actions && <div className="ds-product__actions">{actions}</div>}
    </article>
  );
}
