"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { Textarea } from "@/components/ui/Textarea";
import { TextInput } from "@/components/ui/TextInput";
import "./ContactForm.css";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string; fields: Record<string, string> };

/**
 * The request form. It tells you what is wrong next to the field, keeps what you typed when sending fails,
 * and confirms with a check that draws itself. With the phone line always one tap away, a failure never leaves anyone stuck.
 */
export function ContactForm({ sku, defaultMessage = "" }: { sku?: string; defaultMessage?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), phone: data.get("phone"), message: data.get("message"), website: data.get("website"), sku }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string; errors?: Record<string, string> };
      setStatus(json.ok ? { kind: "done" } : { kind: "error", message: json.error ?? "چند فیلد را باید اصلاح کنید.", fields: json.errors ?? {} });
    } catch {
      setStatus({ kind: "error", message: "ارسال انجام نشد. اینترنت را بررسی کنید یا با فروشگاه تماس بگیرید.", fields: {} });
    }
  }

  if (status.kind === "done") {
    return (
      <div className="ds-contactform__done" role="status">
        <SuccessCheck size={64} />
        <p className="ds-contactform__done-title">درخواست شما ثبت شد</p>
        <p>به‌زودی با شما تماس می‌گیریم. اگر کار فوری دارید، همین حالا زنگ بزنید.</p>
      </div>
    );
  }

  const fields = status.kind === "error" ? status.fields : {};
  return (
    <form onSubmit={onSubmit} className="ds-contactform" noValidate>
      <TextInput name="name" label="نام و نام خانوادگی" autoComplete="name" required error={fields.name} />
      <TextInput name="phone" label="شماره تماس" type="tel" inputMode="tel" autoComplete="tel" ltr required error={fields.phone} />
      <Textarea name="message" label="پیام یا محصول مورد نظر" rows={5} required defaultValue={defaultMessage} error={fields.message} />
      {/* A field people never see and bots fill in. */}
      <div className="ds-contactform__trap" aria-hidden="true">
        <label>
          وب‌سایت
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status.kind === "error" && <Notice tone="error">{status.message}</Notice>}
      <Button type="submit" loading={status.kind === "sending"}>
        ارسال درخواست
      </Button>
    </form>
  );
}
