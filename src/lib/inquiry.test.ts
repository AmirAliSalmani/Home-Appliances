import { describe, expect, it } from "vitest";
import { validateInquiry } from "./inquiry";

const base = { name: "علی رضایی", phone: "09121234567", message: "قیمت این محصول را می‌خواهم" };

describe("validateInquiry", () => {
  it("accepts a valid mobile number", () => {
    expect(validateInquiry(base).ok).toBe(true);
  });
  it("accepts Persian digits and +98 prefix", () => {
    expect(validateInquiry({ ...base, phone: "۰۹۱۲۱۲۳۴۵۶۷" }).ok).toBe(true);
    expect(validateInquiry({ ...base, phone: "+989121234567" }).ok).toBe(true);
  });
  it("accepts a landline with area code", () => {
    expect(validateInquiry({ ...base, phone: "02112345678" }).ok).toBe(true);
  });
  it("rejects a short phone number", () => {
    const r = validateInquiry({ ...base, phone: "0912" });
    expect(r.ok).toBe(false);
  });
  it("rejects an empty name and message", () => {
    const r = validateInquiry({ name: "", phone: base.phone, message: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(expect.arrayContaining(["name", "message"]));
  });
  it("flags honeypot submissions as spam", () => {
    const r = validateInquiry({ ...base, website: "http://spam.example" });
    expect(r.ok && r.spam).toBe(true);
  });
});

describe("validateInquiry with a product list", () => {
  const items = [{ sku: "SNK-1201", name: "سینک", qty: 2 }];
  it("accepts a list without a free-text message", () => {
    const r = validateInquiry({ name: "علی", phone: "09121234567", items });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.items).toEqual(items);
  });
  it("still requires a message when there are no items", () => {
    expect(validateInquiry({ name: "علی", phone: "09121234567", message: "" }).ok).toBe(false);
  });
  it("rejects bad quantities and oversized lists", () => {
    expect(validateInquiry({ name: "علی", phone: "09121234567", items: [{ sku: "A", name: "x", qty: 0 }] }).ok).toBe(false);
    expect(validateInquiry({ name: "علی", phone: "09121234567", items: [{ sku: "A", name: "x", qty: 1.5 }] }).ok).toBe(false);
    const many = Array.from({ length: 31 }, (_, i) => ({ sku: `S${i}`, name: "x", qty: 1 }));
    expect(validateInquiry({ name: "علی", phone: "09121234567", items: many }).ok).toBe(false);
  });
  it("rejects items of the wrong shape", () => {
    expect(validateInquiry({ name: "علی", phone: "09121234567", items: [{ sku: 5, name: "x", qty: 1 }] }).ok).toBe(false);
  });
});
