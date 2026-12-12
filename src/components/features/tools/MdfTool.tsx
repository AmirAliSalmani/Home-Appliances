"use client";

import { useState } from "react";
import { CopyButton } from "@/components/blocks/product/CopyButton";
import { useShop } from "@/components/features/shop/ShopProvider";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Choice";
import { Notice } from "@/components/ui/Notice";
import { Select } from "@/components/ui/Select";
import { TextInput } from "@/components/ui/TextInput";
import { parseCm } from "@/lib/fit";
import { formatNumber } from "@/lib/persian";
import { KERF_CM, MAX_ROWS, planCuts, type Piece, type Row } from "@/lib/tools/mdf";
import type { ToolProduct } from "./tool-types";
import { useUrlState } from "./useUrlState";
import "./tools.css";

const EXAMPLE: Row[] = [
  { w: "45", h: "72", q: "6" },
  { w: "60", h: "72", q: "4" },
  { w: "58", h: "30", q: "8" },
];

export interface MdfToolInitial {
  m?: string;
  grain?: boolean;
  rows?: Row[];
}

/** The MDF sheet estimator: a list of cabinet parts in, the number of sheets and the layout of every cut out. */
export function MdfTool({ sheets, initial }: { sheets: ToolProduct[]; initial: MdfToolInitial }) {
  const [sheetSlug, setSheetSlug] = useState(initial.m && sheets.some((s) => s.slug === initial.m) ? initial.m : sheets[0]?.slug);
  const [grain, setGrain] = useState(initial.grain ?? false);
  const [rows, setRows] = useState<Row[]>(initial.rows ?? EXAMPLE);
  const { add } = useShop();
  const [added, setAdded] = useState(false);
  const sheet = sheets.find((s) => s.slug === sheetSlug) ?? sheets[0];
  const { shareUrl } = useUrlState({ m: sheet?.slug, g: grain ? "1" : undefined, r: rows.map((r) => `${r.w}x${r.h}x${r.q}`).join(",") });

  const parsed = rows.map((r) => ({ w: parseCm(r.w), h: parseCm(r.h), q: parseCm(r.q) }));
  const pieces: Piece[] = parsed.flatMap((p, i) => (p.w && p.h && p.q && Number.isInteger(p.q) ? [{ label: formatNumber(i + 1), widthCm: p.w, heightCm: p.h, qty: p.q }] : []));
  // Planning 300 pieces takes well under a millisecond, so it simply runs on every change.
  const plan = sheet?.widthCm && sheet.heightCm ? planCuts(pieces, { widthCm: sheet.widthCm, heightCm: sheet.heightCm }, { grainLocked: grain }) : null;

  const update = (i: number, key: keyof Row, v: string) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [key]: v } : r)));

  return (
    <div className="ds-tool">
      <section className="ds-tool__panel" aria-labelledby="mdf-in">
        <h2 id="mdf-in" className="ds-tool__h2">
          ورق و قطعه‌ها
        </h2>
        <Select label="کدام ورق؟" hint={sheet ? `اندازه‌ی ورق ${formatNumber(sheet.widthCm ?? 0)} × ${formatNumber(sheet.heightCm ?? 0)} سانتی‌متر` : undefined} value={sheet?.slug ?? ""} onChange={(e) => setSheetSlug(e.target.value)}>
          {sheets.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </Select>
        <Checkbox checked={grain} onChange={(e) => setGrain(e.target.checked)} hint="برای ورق‌های چوبی یا خط‌دار: قطعه‌ها چرخانده نمی‌شوند و عرض همیشه در راستای عرض ورق می‌ماند.">
          جهت طرح ورق ثابت بماند
        </Checkbox>

        <fieldset className="ds-tool__rows">
          <legend className="ds-tool__legend">اندازه‌ی قطعه‌ها، به سانتی‌متر</legend>
          {rows.map((r, i) => (
            <div key={i} className="ds-tool__row" role="group" aria-label={`قطعه ${formatNumber(i + 1)}`}>
              <span className="ds-tool__row-n" aria-hidden="true">
                {formatNumber(i + 1)}
              </span>
              <TextInput label="عرض" ltr inputMode="decimal" value={r.w} onChange={(e) => update(i, "w", e.target.value)} />
              <TextInput label="ارتفاع" ltr inputMode="decimal" value={r.h} onChange={(e) => update(i, "h", e.target.value)} />
              <TextInput label="تعداد" ltr inputMode="numeric" value={r.q} onChange={(e) => update(i, "q", e.target.value)} />
              <Button variant="text" size="s" aria-label={`حذف قطعه ${formatNumber(i + 1)}`} onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>
                حذف
              </Button>
            </div>
          ))}
          <div>
            <Button variant="secondary" size="s" disabled={rows.length >= MAX_ROWS} onClick={() => setRows((rs) => [...rs, { w: "", h: "", q: "1" }])}>
              افزودن قطعه
            </Button>
          </div>
        </fieldset>
      </section>

      {plan && (
        <section className="ds-tool__panel" aria-labelledby="mdf-out" aria-live="polite">
          {plan.sheets.length === 0 ? (
            <Notice tone="info" title="هنوز قطعه‌ی معتبری وارد نشده">
              عرض، ارتفاع و تعداد (عدد صحیح) هر قطعه را بنویسید.
            </Notice>
          ) : (
            <>
              <h2 id="mdf-out" className="ds-tool__h2">
                به <span className="ds-tool__big">{formatNumber(plan.sheets.length)}</span> ورق نیاز دارید
              </h2>
              <p className="ds-tool__note">
                مساحت قطعه‌ها {formatNumber(Math.round(plan.pieceAreaM2 * 100) / 100)} مترمربع از {formatNumber(Math.round(plan.sheetAreaM2 * 100) / 100)} مترمربع ورق است؛ ضایعات حدود {formatNumber(Math.round(plan.waste * 100))} درصد. برای هر برش {formatNumber(KERF_CM * 10)} میلی‌متر ضخامت تیغه حساب شده است.
              </p>
              <ol className="ds-tool__sheets">
                {plan.sheets.map((s, i) => (
                  <li key={i}>
                    <svg viewBox={`0 0 ${sheet!.widthCm} ${sheet!.heightCm}`} role="img" aria-label={`چیدمان ورق ${formatNumber(i + 1)} با ${formatNumber(s.placements.length)} قطعه`} className="ds-tool__sheet">
                      <rect className="ds-tool__sheet-bg" x="0" y="0" width={sheet!.widthCm} height={sheet!.heightCm} />
                      {s.placements.map((p, k) => (
                        <g key={k}>
                          <rect className="ds-tool__piece" x={p.x} y={p.y} width={p.w} height={p.h} />
                          {p.w > 22 && p.h > 14 && (
                            <text className="ds-tool__piece-label" x={p.x + p.w / 2} y={p.y + p.h / 2} textAnchor="middle" dominantBaseline="middle">
                              {p.label}
                            </text>
                          )}
                        </g>
                      ))}
                    </svg>
                    <p className="ds-tool__caption">ورق {formatNumber(i + 1)}</p>
                  </li>
                ))}
              </ol>
            </>
          )}
          {plan.tooBig.length > 0 && (
            <Notice tone="warning" title="قطعه‌ی بزرگ‌تر از ورق">
              {plan.tooBig.length === 1 ? "یکی از قطعه‌ها" : `${formatNumber(plan.tooBig.length)} قطعه`} از ورق بزرگ‌تر است{grain ? " (یا با ثابت‌ماندن جهت طرح جا نمی‌شود)" : ""} و در چیدمان نیامده.
            </Notice>
          )}
          <div className="ds-tool__actions">
            {sheet && plan.sheets.length > 0 && (
              <Button
                variant="primary"
                icon="list"
                onClick={() => {
                  add({ sku: sheet.sku, slug: sheet.slug, name: sheet.name }, plan.sheets.length);
                  setAdded(true);
                }}
              >
                افزودن {formatNumber(plan.sheets.length)} ورق به فهرست درخواست
              </Button>
            )}
            {shareUrl && (
              <CopyButton text={shareUrl} label="کپی پیوند این نتیجه" className="ds-copy">
                کپی پیوند این نتیجه
              </CopyButton>
            )}
          </div>
          <p className="ds-visually-hidden" role="status">
            {added ? "به فهرست درخواست اضافه شد." : ""}
          </p>
        </section>
      )}
    </div>
  );
}
