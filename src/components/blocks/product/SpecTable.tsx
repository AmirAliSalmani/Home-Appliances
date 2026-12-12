import type { Product } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import { CopyButton } from "./CopyButton";

const INSTALL = { none: "بدون نیاز به نصب تخصصی", recommended: "نصب توسط متخصص توصیه می‌شود", required: "نصب تخصصی لازم است" } as const;

type Group = { title: string; rows: { label: string; value: string }[] };

function groups(p: Product): Group[] {
  const d = p.dimensions;
  const size: Group["rows"] = [
    ...(d
      ? [
          { label: "عرض", value: `${formatNumber(d.widthCm)} سانتی‌متر` },
          { label: "عمق", value: `${formatNumber(d.depthCm)} سانتی‌متر` },
          { label: "ارتفاع", value: `${formatNumber(d.heightCm)} سانتی‌متر` },
        ]
      : []),
    ...(p.weightKg ? [{ label: "وزن", value: `${formatNumber(p.weightKg)} کیلوگرم` }] : []),
  ];
  return [
    { title: "مشخصات", rows: p.specs },
    { title: "ابعاد و وزن", rows: size },
    {
      title: "کالا و خدمات",
      rows: [
        { label: "برند", value: p.brand },
        { label: "کد کالا", value: p.sku },
        ...(p.warrantyMonths ? [{ label: "گارانتی", value: `${formatNumber(p.warrantyMonths)} ماه` }] : []),
        { label: "نصب", value: INSTALL[p.installation] },
      ],
    },
  ].filter((g) => g.rows.length > 0);
}

/** The full technical specification in groups. The SKU row has a copy button; the print stylesheet turns the section into a clean data sheet. */
export function SpecTable({ product }: { product: Product }) {
  return (
    <section className="ds-specs" aria-labelledby="pdp-specs">
      <h2 id="pdp-specs" className="ds-specs__title">
        مشخصات فنی
      </h2>
      <div className="ds-specs__groups">
        {groups(product).map((g) => (
          <table key={g.title} className="ds-specs__table">
            <caption>{g.title}</caption>
            <tbody>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td>
                    {r.label === "کد کالا" ? (
                      <span className="ds-specs__sku">
                        <bdi dir="ltr">{r.value}</bdi>
                        <CopyButton text={r.value} label={`کپی کد کالا، ${r.value}`} className="ds-copy ds-specs__copy">
                          کپی
                        </CopyButton>
                      </span>
                    ) : (
                      r.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </section>
  );
}
