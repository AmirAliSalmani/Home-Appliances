import { expect, test } from "@playwright/test";
import { routes } from "./routes";

/** Every page that should be found has a title, description, one canonical address, one h1 and valid structured data. */
const indexable = ["home", "products", "category", "product", "contact", "about", "guides", "guide", "tools", "tools-fit", "tools-mdf", "tools-hood", "policy"];

for (const route of routes.filter((r) => indexable.includes(r.name))) {
  test(`seo: ${route.name}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same on every size");
    await page.goto(route.path, { waitUntil: "domcontentloaded" });
    await expect(page).toHaveTitle(/.{8,}/);
    expect(await page.locator('meta[name="description"]').getAttribute("content")).toMatch(/.{30,}/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical, "canonical").toBeTruthy();
    expect(new URL(canonical!).pathname).toBe(new URL(route.path, "http://x").pathname);
    expect(await page.getByRole("heading", { level: 1 }).count(), "one h1").toBe(1);
    expect(await page.locator('meta[property="og:image"]').count(), "social image").toBeGreaterThan(0);
    for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(() => JSON.parse(json)).not.toThrow();
    }
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("a category page still lists products you can open", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same on every size");
    await page.goto("/category/sinks");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".ds-listing__grid a[href^='/product/']").first()).toBeVisible();
  });

  test("a product page still shows its price and specification", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same on every size");
    await page.goto("/product/sample-sink-double-bowl-120");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".ds-pdp__price-row")).toContainText("تومان");
    await expect(page.getByRole("table").first()).toBeVisible();
  });

  test("a guide is readable", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same on every size");
    await page.goto("/guides/choosing-a-sink");
    await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
  });
});
