import type { Product } from "@/lib/catalog/types";
import { formatNumber, formatToman } from "@/lib/persian";

export interface CompareRow {
  label: string;
  values: string[];
  /** True when the products do not all share the same value, so the UI can highlight it. */
  differs: boolean;
}

const dash = "—";

function row(label: string, values: string[]): CompareRow {
  const unique = new Set(values);
  return { label, values, differs: unique.size > 1 };
}

/** Builds side-by-side rows: key facts first, then the union of all spec labels in first-seen order. */
export function buildCompareRows(products: Product[]): CompareRow[] {
  const rows: CompareRow[] = [
    row("برند", products.map((p) => p.brand)),
    row("قیمت", products.map((p) => (p.priceToman === null ? "تماس بگیرید" : formatToman(p.priceToman)))),
    row("ابعاد (عرض × عمق × ارتفاع)", products.map((p) => (p.dimensions ? `${formatNumber(p.dimensions.widthCm)} × ${formatNumber(p.dimensions.depthCm)} × ${formatNumber(p.dimensions.heightCm)} سانتی‌متر` : dash))),
    row("وزن", products.map((p) => (p.weightKg ? `${formatNumber(p.weightKg)} کیلوگرم` : dash))),
    row("گارانتی", products.map((p) => (p.warrantyMonths ? `${formatNumber(p.warrantyMonths)} ماه` : dash))),
  ];
  const labels: string[] = [];
  for (const p of products) for (const s of p.specs) if (!labels.includes(s.label)) labels.push(s.label);
  for (const label of labels) {
    rows.push(row(label, products.map((p) => p.specs.find((s) => s.label === label)?.value ?? dash)));
  }
  return rows;
}
