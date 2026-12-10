"use client";

import Link from "next/link";
import { useState } from "react";
import { formatNumber } from "@/lib/persian";
import { MAX_QTY } from "@/lib/list";
import { useShop } from "@/components/features/shop/ShopProvider";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string; fields?: Record<string, string> };

export function ListView() {
  const { items, ready, setItemQty, remove, clear, count } = useShop();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  if (!ready) return <p className="empty" aria-busy="true">در حال بارگذاری…</p>;

  if (status.kind === "done") {
    return (
      <div className="success" role="status">
        <svg className="check check--big" viewBox="0 0 52 52" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="26" cy="26" r="23" />
          <path d="M15 27l8 8 14-17" pathLength={1} />
        </svg>
        <h2>درخواست شما ثبت شد</h2>
        <p>به‌زودی برای تأیید قیمت و موجودی با شما تماس می‌گیریم.</p>
        <Link href="/products" className="btn btn--primary">
          ادامه‌ی مشاهده محصولات
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty">
        <p>فهرست شما خالی است. محصولات مورد نظر را با دکمه‌ی «افزودن به فهرست درخواست» اضافه کنید و یک‌جا برای قیمت و موجودی درخواست بدهید.</p>
        <Link href="/products" className="btn btn--primary">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          message: data.get("message"),
          website: data.get("website"),
          items: items.map(({ sku, name, qty }) => ({ sku, name, qty })),
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string; errors?: Record<string, string> };
      if (json.ok) {
        clear();
        setStatus({ kind: "done" });
      } else {
        setStatus({ kind: "error", message: json.error ?? "لطفاً فیلدها را بررسی کنید.", fields: json.errors });
      }
    } catch {
      setStatus({ kind: "error", message: "ارسال انجام نشد. لطفاً تماس تلفنی بگیرید یا بعداً تلاش کنید." });
    }
  }

  const fields = status.kind === "error" ? (status.fields ?? {}) : {};

  return (
    <div className="listview">
      <section aria-labelledby="items-h">
        <h2 id="items-h">محصولات انتخاب‌شده ({formatNumber(count)} عدد)</h2>
        <ul className="rows">
          {items.map((i) => (
            <li key={i.sku} className="row">
              <div className="row__main">
                <Link href={`/product/${i.slug}`}>{i.name}</Link>
                <span className="row__sku" dir="ltr">{i.sku}</span>
              </div>
              <div className="stepper" role="group" aria-label={`تعداد ${i.name}`}>
                <button type="button" onClick={() => setItemQty(i.sku, i.qty - 1)} aria-label="کم کردن" disabled={i.qty <= 1}>−</button>
                <output aria-live="polite">{formatNumber(i.qty)}</output>
                <button type="button" onClick={() => setItemQty(i.sku, i.qty + 1)} aria-label="زیاد کردن" disabled={i.qty >= MAX_QTY}>+</button>
              </div>
              <button type="button" className="row__remove" onClick={() => remove(i.sku)} aria-label={`حذف ${i.name}`}>
                حذف
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="send-h">
        <h2 id="send-h">ارسال درخواست قیمت و موجودی</h2>
        <p>شماره‌ی تماس خود را بنویسید. قیمت و موجودی را تأیید می‌کنیم و هماهنگی ارسال را انجام می‌دهیم.</p>
        <form onSubmit={onSubmit} className="form" noValidate>
          <div className="field">
            <label htmlFor="l-name">نام و نام خانوادگی</label>
            <input id="l-name" name="name" autoComplete="name" required aria-invalid={Boolean(fields.name)} />
            {fields.name && <p className="field__error">{fields.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="l-phone">شماره تماس</label>
            <input id="l-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required aria-invalid={Boolean(fields.phone)} />
            {fields.phone && <p className="field__error">{fields.phone}</p>}
          </div>
          <div className="field">
            <label htmlFor="l-message">توضیحات (اختیاری)</label>
            <textarea id="l-message" name="message" rows={3} aria-invalid={Boolean(fields.message)} placeholder="مثلاً شهر مقصد، اندازه‌ی کابینت یا زمان مناسب تماس" />
            {fields.message && <p className="field__error">{fields.message}</p>}
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="l-website">وب‌سایت</label>
            <input id="l-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {status.kind === "error" && (
            <p className="notice notice--error" role="alert">
              {status.message}
            </p>
          )}
          <button type="submit" className="btn btn--primary" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "در حال ارسال…" : "ارسال درخواست"}
          </button>
        </form>
      </section>
    </div>
  );
}
