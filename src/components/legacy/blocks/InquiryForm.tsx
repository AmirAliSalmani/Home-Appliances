"use client";

import { useState } from "react";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string; fields?: Record<string, string> };

export function InquiryForm({ sku, defaultMessage = "" }: { sku?: string; defaultMessage?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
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
          sku,
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string; errors?: Record<string, string> };
      if (json.ok) {
        setStatus({ kind: "done" });
        form.reset();
      } else {
        setStatus({ kind: "error", message: json.error ?? "لطفاً فیلدها را بررسی کنید.", fields: json.errors });
      }
    } catch {
      setStatus({ kind: "error", message: "ارسال انجام نشد. لطفاً تماس تلفنی بگیرید یا بعداً تلاش کنید." });
    }
  }

  if (status.kind === "done") {
    return (
      <p className="notice notice--ok" role="status">
        درخواست شما ثبت شد. به‌زودی با شما تماس می‌گیریم.
      </p>
    );
  }

  const fields = status.kind === "error" ? (status.fields ?? {}) : {};

  return (
    <form onSubmit={onSubmit} className="form" noValidate>
      <div className="field">
        <label htmlFor="inq-name">نام و نام خانوادگی</label>
        <input id="inq-name" name="name" autoComplete="name" required aria-invalid={Boolean(fields.name)} />
        {fields.name && <p className="field__error">{fields.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="inq-phone">شماره تماس</label>
        <input id="inq-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required aria-invalid={Boolean(fields.phone)} />
        {fields.phone && <p className="field__error">{fields.phone}</p>}
      </div>
      <div className="field">
        <label htmlFor="inq-message">پیام یا محصول مورد نظر</label>
        <textarea id="inq-message" name="message" rows={5} required defaultValue={defaultMessage} aria-invalid={Boolean(fields.message)} />
        {fields.message && <p className="field__error">{fields.message}</p>}
      </div>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="inq-website">وب‌سایت</label>
        <input id="inq-website" name="website" tabIndex={-1} autoComplete="off" />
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
  );
}
