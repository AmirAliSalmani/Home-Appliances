import { describe, expect, it } from "vitest";
import { breadcrumbJsonLd, productJsonLd, storeJsonLd } from "./seo";
import { getProduct } from "./catalog";

describe("storeJsonLd", () => {
  it("keeps placeholder contact details out of structured data until the owner confirms them", () => {
    const data = storeJsonLd();
    expect(data["@type"]).toBe("HomeGoodsStore");
    expect(data).not.toHaveProperty("telephone");
    expect(data).not.toHaveProperty("address");
    expect(data).not.toHaveProperty("openingHoursSpecification");
  });
});

describe("productJsonLd", () => {
  const p = getProduct("sample-sink-double-bowl-120")!;
  it("gives the price in rial with the right availability", () => {
    const data = productJsonLd(p, "سینک") as { offers: { price: number; priceCurrency: string; availability: string } };
    expect(data.offers.priceCurrency).toBe("IRR");
    expect(data.offers.price).toBe(p.priceToman! * 10);
    expect(data.offers.availability).toContain("InStock");
  });
  it("omits the offer when the price is given by phone", () => {
    expect(productJsonLd({ ...p, priceToman: null }, "سینک")).not.toHaveProperty("offers");
  });
});

describe("breadcrumbJsonLd", () => {
  it("numbers the steps from 1 with absolute addresses", () => {
    const d = breadcrumbJsonLd([{ name: "a", path: "/" }, { name: "b", path: "/x" }]) as { itemListElement: { position: number; item: string }[] };
    expect(d.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(d.itemListElement[1]!.item).toMatch(/^https?:\/\/.+\/x$/);
  });
});
