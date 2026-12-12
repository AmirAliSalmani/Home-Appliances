"use client";

import Link from "next/link";
import { AddToListButton } from "@/components/features/shop/AddToListButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { StockStatus } from "@/components/ui/StockStatus";
import type { ToolProduct } from "./tool-types";

/** One product offered at the end of a tool: what it is, whether it is here, and the way to put it on the request list. */
export function ToolProductRow({ product: p, note }: { product: ToolProduct; note?: string }) {
  return (
    <li className="ds-tool__product">
      <div className="ds-tool__product-main">
        <Link href={`/product/${p.slug}`} prefetch={false} className="ds-tool__product-name">
          {p.name}
        </Link>
        <span className="ds-tool__product-meta">
          {p.brand}
          {note ? ` · ${note}` : ""}
        </span>
      </div>
      <PriceTag amount={p.priceToman} />
      <StockStatus state={p.availability} />
      <AddToListButton sku={p.sku} slug={p.slug} name={p.name} variant="ghost" compact showLink={false} />
    </li>
  );
}
