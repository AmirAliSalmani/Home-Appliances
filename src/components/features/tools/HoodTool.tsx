"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/blocks/product/CopyButton";
import { Checkbox } from "@/components/ui/Choice";
import { Select } from "@/components/ui/Select";
import { TextInput } from "@/components/ui/TextInput";
import { Notice } from "@/components/ui/Notice";
import { parseCm } from "@/lib/fit";
import { AIR_CHANGES, hoodNeed, matchingHoods, type Cooking } from "@/lib/tools/hood";
import { formatNumber } from "@/lib/persian";
import { ToolProductRow } from "./ToolProductRow";
import type { ToolProduct } from "./tool-types";
import { useUrlState } from "./useUrlState";
import "./tools.css";

const COOKING: Record<Cooking, string> = { light: "سبک: جوشاندن و پخت ساده", normal: "معمولی: پخت روزانه و سرخ‌کردن گاه‌به‌گاه", heavy: "سنگین: سرخ‌کردن و کباب زیاد" };
const WIDTHS = [60, 75, 90];

export interface HoodToolInitial {
  l?: string;
  w?: string;
  h?: string;
  cook?: string;
  open?: boolean;
  bends?: string;
  ct?: string;
}

/** The suction calculator. It shows its working line by line, so the number can be explained to the shop or an installer. */
export function HoodTool({ hoods, initial }: { hoods: ToolProduct[]; initial: HoodToolInitial }) {
  const [l, setL] = useState(initial.l ?? "4");
  const [w, setW] = useState(initial.w ?? "3");
  const [h, setH] = useState(initial.h ?? "2.6");
  const [cook, setCook] = useState<Cooking>(initial.cook === "light" || initial.cook === "heavy" ? initial.cook : "normal");
  const [open, setOpen] = useState(initial.open ?? false);
  const [bends, setBends] = useState(initial.bends ?? "1");
  const [ct, setCt] = useState(initial.ct && WIDTHS.includes(Number(initial.ct)) ? initial.ct : "60");
  const { shareUrl } = useUrlState({ l, w, h, cook, open: open ? "1" : undefined, bends, ct });

  const dims = [parseCm(l), parseCm(w), parseCm(h)];
  const valid = dims.every((d) => d !== undefined && d <= 30);
  const need = useMemo(
    () => (valid ? hoodNeed({ lengthM: dims[0]!, widthM: dims[1]!, heightM: dims[2]!, cooking: cook, openPlan: open, ductBends: Number(bends), cooktopWidthCm: Number(ct) }) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [l, w, h, cook, open, bends, ct, valid],
  );
  const matches = useMemo(() => (need ? matchingHoods(hoods, need).slice(0, 6) : []), [need, hoods]);

  const fmt = (n: number) => formatNumber(Math.round(n * 10) / 10);

  return (
    <div className="ds-tool">
      <section className="ds-tool__panel" aria-labelledby="hood-in">
        <h2 id="hood-in" className="ds-tool__h2">
          آشپزخانه‌ی شما
        </h2>
        <div className="ds-tool__grid3">
          <TextInput label="طول" unit="متر" ltr inputMode="decimal" value={l} onChange={(e) => setL(e.target.value)} />
          <TextInput label="عرض" unit="متر" ltr inputMode="decimal" value={w} onChange={(e) => setW(e.target.value)} />
          <TextInput label="ارتفاع سقف" unit="متر" ltr inputMode="decimal" value={h} onChange={(e) => setH(e.target.value)} />
        </div>
        {!valid && <Notice tone="warning">طول، عرض و ارتفاع را به متر بنویسید، مثلاً ۴ یا ۲٫۶.</Notice>}
        <div className="ds-tool__grid2">
          <Select label="چه‌طور آشپزی می‌کنید؟" value={cook} onChange={(e) => setCook(e.target.value as Cooking)}>
            {(Object.keys(COOKING) as Cooking[]).map((k) => (
              <option key={k} value={k}>
                {COOKING[k]}
              </option>
            ))}
          </Select>
          <Select label="عرض اجاق" value={ct} onChange={(e) => setCt(e.target.value)}>
            {WIDTHS.map((x) => (
              <option key={x} value={x}>
                {formatNumber(x)} سانتی‌متر
              </option>
            ))}
          </Select>
          <Select label="تعداد زانویی کانال خروجی" hint="هر زانویی کمی از مکش می‌کاهد." value={bends} onChange={(e) => setBends(e.target.value)}>
            {[0, 1, 2, 3, 4].map((x) => (
              <option key={x} value={x}>
                {formatNumber(x)}
              </option>
            ))}
          </Select>
        </div>
        <Checkbox checked={open} onChange={(e) => setOpen(e.target.checked)} hint="آشپزخانه‌ی اُپن، بدون دیوار یا در، بخار را به بقیه‌ی خانه می‌برد.">
          آشپزخانه به پذیرایی باز است
        </Checkbox>
      </section>

      {need && (
        <section className="ds-tool__panel" aria-labelledby="hood-out" aria-live="polite">
          <h2 id="hood-out" className="ds-tool__h2">
            قدرت مکش لازم: حدود <span className="ds-tool__big">{formatNumber(need.requiredM3h)}</span> مترمکعب بر ساعت
          </h2>
          <ol className="ds-tool__steps">
            <li>
              حجم آشپزخانه: {fmt(dims[0]!)} × {fmt(dims[1]!)} × {fmt(dims[2]!)} = {fmt(need.volumeM3)} مترمکعب
            </li>
            <li>
              هوا باید ساعتی {formatNumber(AIR_CHANGES[cook])} بار عوض شود: {fmt(need.volumeM3)} × {formatNumber(AIR_CHANGES[cook])} = {fmt(need.baseM3h)}
            </li>
            <li>
              ضریب اُپن و زانویی‌ها: ×{formatNumber(Math.round(need.marginFactor * 100) / 100)} ={" "}
              {fmt(need.baseM3h * need.marginFactor)}
            </li>
            <li>گرد‌شده به بالا (مضرب ۵۰): {formatNumber(need.requiredM3h)}</li>
            <li>عرض هود حداقل هم‌اندازه‌ی اجاق: {formatNumber(need.minWidthCm)} سانتی‌متر</li>
          </ol>
          <p className="ds-tool__note">این یک برآورد است، نه محاسبه‌ی مهندسی. اگر کانال خروجی بلند است یا اجاق روی جزیره قرار دارد، با فروشگاه مشورت کنید.</p>
        </section>
      )}

      {need && (
        <section aria-labelledby="hood-match">
          <h2 id="hood-match" className="ds-tool__h2">
            هودهای مناسب
          </h2>
          {matches.length > 0 ? (
            <ul className="ds-tool__products">
              {matches.map((p) => (
                <ToolProductRow key={p.slug} product={p} note={`${formatNumber(p.suction ?? 0)} مترمکعب بر ساعت · ${formatNumber(p.widthCm ?? 0)} سانتی‌متر`} />
              ))}
            </ul>
          ) : (
            <Notice tone="info" title="مدلی با این مشخصات در فهرست نیست">
              برای سفارش یا پیشنهاد مدل مناسب با فروشگاه تماس بگیرید.
            </Notice>
          )}
          {shareUrl && (
            <CopyButton text={shareUrl} label="کپی پیوند این نتیجه" className="ds-copy">
              کپی پیوند این نتیجه
            </CopyButton>
          )}
        </section>
      )}
    </div>
  );
}
