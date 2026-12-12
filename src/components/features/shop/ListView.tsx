"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Notice } from "@/components/ui/Notice";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { TextInput } from "@/components/ui/TextInput";
import { Textarea } from "@/components/ui/Textarea";
import { MAX_QTY } from "@/lib/list";
import { formatNumber } from "@/lib/persian";
import { useShop } from "@/components/features/shop/ShopProvider";
import "./ListView.css";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string; fields?: Record<string, string> };

/**
 * The request list: what the shopper picked, how many, and a short form to get a price and stock confirmation.
 * There is no total on purpose: prices are confirmed by the shop, so the page never shows a made-up sum.
 */
export function ListView() {
  const { items, ready, setItemQty, remove, clear, count } = useShop();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  if (!ready) {
    return (
      <p className="ds-list__loading" aria-busy="true">
        در حال بارگذاری…
      </p>
    );
  }

  if (status.kind === "done") {
    return (
      <div className="ds-list__done" role="status">
        <SuccessCheck size={72} />
        <h2>درخواست شما ثبت شد</h2>
        <p>به‌زودی برای تأیید قیمت و موجودی با شما تماس می‌گیریم.</p>
        <ButtonLink href="/products" prefetch={false}>
          ادامه‌ی مشاهده محصولات
        </ButtonLink>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        level={2}
        title="فهرست درخواست شما خالی است"
        icon="list"
        action={
          <ButtonLink href="/products" prefetch={false}>
            مشاهده محصولات
          </ButtonLink>
        }
      >
        محصولات مورد نظر را با دکمه‌ی «افزودن» اضافه کنید و یک‌جا برای قیمت و موجودی درخواست بدهید.
      </EmptyState>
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
    <div className="ds-list">
      <section aria-labelledby="list-items" className="ds-list__items">
        <h2 id="list-items" className="ds-list__title">
          محصولات انتخاب‌شده
          <span className="ds-list__count">
            {formatNumber(items.length)} قلم، {formatNumber(count)} عدد
          </span>
        </h2>
        <ul className="ds-list__rows">
          {items.map((i) => (
            <li key={i.sku} className="ds-list__row">
              <div className="ds-list__main">
                <Link href={`/product/${i.slug}`} prefetch={false} className="ds-list__name">
                  {i.name}
                </Link>
                <span className="ds-list__sku ds-ltr">{i.sku}</span>
              </div>
              <div className="ds-qty" role="group" aria-label={`تعداد ${i.name}`}>
                <button type="button" className="ds-qty__button" onClick={() => setItemQty(i.sku, i.qty - 1)} aria-label="کم کردن" disabled={i.qty <= 1}>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                    <path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                <output className="ds-qty__value ds-num" aria-live="polite">
                  {formatNumber(i.qty)}
                </output>
                <button type="button" className="ds-qty__button" onClick={() => setItemQty(i.sku, i.qty + 1)} aria-label="زیاد کردن" disabled={i.qty >= MAX_QTY}>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                    <path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <button type="button" className="ds-list__remove" onClick={() => remove(i.sku)} aria-label={`حذف ${i.name}`}>
                حذف
              </button>
            </li>
          ))}
        </ul>
        <p className="ds-list__note">قیمت‌ها را خودمان بررسی و تأیید می‌کنیم؛ جمع نهایی را هنگام تماس اعلام می‌کنیم.</p>
      </section>

      <section aria-labelledby="list-send" className="ds-list__send">
        <h2 id="list-send" className="ds-list__title">
          ارسال درخواست قیمت و موجودی
        </h2>
        <p className="ds-list__lead">شماره‌ی تماس خود را بنویسید. قیمت و موجودی را تأیید می‌کنیم و هماهنگی ارسال را انجام می‌دهیم.</p>
        <form onSubmit={onSubmit} className="ds-list__form" noValidate>
          <TextInput label="نام و نام خانوادگی" name="name" autoComplete="name" required error={fields.name} />
          <TextInput label="شماره تماس" name="phone" type="tel" inputMode="tel" autoComplete="tel" ltr required error={fields.phone} hint="مثلاً ۰۹۱۲۱۲۳۴۵۶۷" />
          <Textarea label="توضیحات" name="message" rows={3} optional error={fields.message} placeholder="شهر مقصد، اندازه‌ی کابینت یا زمان مناسب تماس" />
          <div className="ds-list__trap" aria-hidden="true">
            <label htmlFor="l-website">وب‌سایت</label>
            <input id="l-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {status.kind === "error" && <Notice tone="error">{status.message}</Notice>}
          <Button type="submit" size="l" fullWidth loading={status.kind === "sending"} loadingLabel="در حال ارسال">
            ارسال درخواست
          </Button>
        </form>
      </section>
    </div>
  );
}
