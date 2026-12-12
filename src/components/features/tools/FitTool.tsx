"use client";

import { useCallback, useState } from "react";
import { CopyButton } from "@/components/blocks/product/CopyButton";
import { FitChecker } from "@/components/features/fit/FitChecker";
import { Select } from "@/components/ui/Select";
import { FIT_CATEGORIES, type Axis } from "@/lib/fit";
import { ToolProductRow } from "./ToolProductRow";
import type { ToolProduct } from "./tool-types";
import { useUrlState } from "./useUrlState";
import "./tools.css";

type Raw = Partial<Record<Axis, string>>;

export interface FitToolInitial {
  category: string;
  slug?: string;
  raw: Raw;
}

/** The standalone "will it fit?" page: choose a kind of product, choose a model, type the space, read the answer. The address keeps the whole answer. */
export function FitTool({ products, categories, initial }: { products: ToolProduct[]; categories: { slug: string; name: string }[]; initial: FitToolInitial }) {
  const [category, setCategory] = useState(initial.category);
  const inCategory = products.filter((p) => p.categorySlug === category && p.widthCm);
  const [slug, setSlug] = useState(initial.slug && inCategory.some((p) => p.slug === initial.slug) ? initial.slug : inCategory[0]?.slug);
  const [raw, setRaw] = useState<Raw>(initial.raw);
  const product = inCategory.find((p) => p.slug === slug) ?? inCategory[0];
  const onValues = useCallback((r: Raw) => setRaw(r), []);
  const { shareUrl } = useUrlState({ c: category, p: product?.slug, w: raw.width, d: raw.depth, h: raw.height });

  return (
    <div className="ds-tool">
      <div className="ds-tool__pick">
        <Select
          label="چه چیزی می‌خرید؟"
          value={category}
          onChange={(e) => {
            const c = e.target.value;
            setCategory(c);
            setSlug(products.find((p) => p.categorySlug === c && p.widthCm)?.slug);
            setRaw({});
          }}
        >
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </Select>
        <Select label="کدام مدل؟" value={product?.slug ?? ""} onChange={(e) => setSlug(e.target.value)}>
          {inCategory.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </Select>
      </div>

      {product && FIT_CATEGORIES[category] && (
        <FitChecker
          key={`${category}-${product.slug}`}
          dimensions={{ widthCm: product.widthCm ?? 0, depthCm: product.depthCm ?? 0, heightCm: product.heightCm ?? 0 }}
          categorySlug={category}
          initial={raw}
          onValues={onValues}
        />
      )}

      {product && (
        <div className="ds-tool__result">
          <h2 className="ds-tool__h2">قدم بعدی</h2>
          <ul className="ds-tool__products">
            <ToolProductRow product={product} />
          </ul>
          {shareUrl && (
            <CopyButton text={shareUrl} label="کپی پیوند این نتیجه" className="ds-copy">
              کپی پیوند این نتیجه
            </CopyButton>
          )}
        </div>
      )}
    </div>
  );
}
