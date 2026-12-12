import { expect, test } from "@playwright/test";

const slanted = encodeURIComponent("مورب");

/** The product list: filters are links, the list updates in place, and every state can be shared. */
test.describe("listing", () => {
  test("choosing a filter updates the list in place and the address", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
    await page.goto("/category/hoods", { waitUntil: "networkidle" });
    await page.evaluate(() => ((window as unknown as { __same?: boolean }).__same = true));
    const count = page.locator(".ds-listing__count");
    await expect(count).toHaveText("۵ محصول");

    await page.locator(".ds-listing__rail").getByRole("link", { name: /مورب/ }).click();
    await expect(page).toHaveURL(new RegExp(`type=${slanted}`));
    await expect(count).toContainText("۲ محصول از ۵");
    await expect(page.locator(".ds-listing__active")).toContainText("نوع: مورب");
    // No page load happened: our marker on `window` is still there.
    expect(await page.evaluate(() => (window as unknown as { __same?: boolean }).__same)).toBe(true);
    await expect(page.locator(".ds-listing__grid > li")).toHaveCount(2);
  });

  test("an active filter is removed from its chip, and 'clear all' resets", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
    await page.goto(`/category/hoods?type=${slanted}&stock=in-stock`, { waitUntil: "networkidle" });
    await expect(page.locator(".ds-listing__active li")).toHaveCount(2);
    await page.locator(".ds-listing__active li").first().getByRole("link").click();
    await expect(page.locator(".ds-listing__active li")).toHaveCount(1);
    await page.locator(".ds-listing__rail").getByRole("link", { name: "پاک کردن همه" }).click();
    await expect(page).toHaveURL(/\/category\/hoods$/);
    await expect(page.locator(".ds-listing__count")).toHaveText("۵ محصول");
  });

  test("sorting by price puts the cheapest first and keeps the filters", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
    await page.goto("/category/sinks", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "ارزان‌ترین" }).click();
    await expect(page).toHaveURL(/sort=price-asc/);
    await expect(page.locator(".ds-listing__grid > li").first()).toContainText("سینک تک‌لگن توکار استیل ۷۰");
  });

  test("works without JavaScript: the filters are plain links", async ({ browser }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
    const context = await browser.newContext({ javaScriptEnabled: false, locale: "fa-IR", viewport: { width: 1366, height: 900 } });
    const page = await context.newPage();
    await page.goto("/category/hoods");
    await page.locator(".ds-listing__rail").getByRole("link", { name: /مورب/ }).click();
    await expect(page).toHaveURL(new RegExp(`type=${slanted}`));
    await expect(page.locator(".ds-listing__grid > li")).toHaveCount(2);
    await context.close();
  });

  test("unknown filter values in a link are ignored", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
    await page.goto("/category/hoods?type=%3Cscript%3E&bogus=1", { waitUntil: "networkidle" });
    await expect(page.locator(".ds-listing__count")).toHaveText("۵ محصول");
    await expect(page.locator(".ds-listing__active")).toHaveCount(0);
  });

  test("a filtered page points search engines back to the category", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
    await page.goto(`/category/hoods?type=${slanted}`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/category\/hoods$/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("an empty result says what to do and offers a way out", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
    await page.goto(`/category/hoods?type=${slanted}&width=${encodeURIComponent("۹۰ سانتی‌متر")}&stock=on-order`, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "محصولی با این فیلترها پیدا نشد" })).toBeVisible();
    await expect(page.locator(".ds-listing__relax a").first()).toContainText("محصول");
  });

  test("phones: filters open in a sheet, and the sheet shows the result count", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "the sheet is for phones");
    await page.goto("/category/hoods", { waitUntil: "networkidle" });
    await expect(page.locator(".ds-listing__rail")).toBeHidden();
    await page.getByRole("button", { name: /فیلترها/ }).click();
    const sheet = page.getByRole("dialog", { name: "فیلتر محصولات" });
    await expect(sheet).toBeVisible();
    await sheet.getByRole("link", { name: /مورب/ }).click();
    await expect(sheet.getByRole("button", { name: /نمایش ۲ محصول/ })).toBeVisible();
    await sheet.getByRole("button", { name: /نمایش/ }).click();
    await expect(sheet).toBeHidden();
    await expect(page.locator(".ds-listing__grid > li")).toHaveCount(2);
  });
});
