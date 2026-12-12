import { expect, test } from "@playwright/test";

/** Search, compare and the request list: the three places a shopper gathers what they want. */
test.describe("search", () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
  });

  test("typing shows categories and products in groups, and Enter on a row opens it", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const box = page.getByRole("combobox", { name: "جستجوی محصول" });
    await box.fill("سینک");
    const list = page.getByRole("listbox", { name: "پیشنهادها" });
    await expect(list).toBeVisible();
    await expect(list.getByText("دسته‌ها", { exact: true })).toBeVisible();
    await expect(list.getByText("محصولات", { exact: true })).toBeVisible();
    await expect(list.getByRole("option").last()).toContainText("همه‌ی نتایج «سینک»");
    await box.press("ArrowDown");
    await box.press("Enter");
    await page.waitForURL(/\/category\/sinks/);
  });

  test("a typo still finds the product, on the results page", async ({ page }) => {
    await page.goto("/search?q=%D8%B3%DB%8C%D9%86%DA%AF", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("سینگ");
    await expect(page.locator(".ds-listing__grid > li").first()).toContainText("سینک");
  });

  test("nothing found says what to try", async ({ page }) => {
    await page.goto("/search?q=%DA%A9%D9%81%D8%B4%D8%AF%D9%88%D8%B2%DA%A9", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: /چیزی پیدا نشد/ })).toBeVisible();
  });

  test("an empty box offers recent searches after one is made, and '/' focuses the box", async ({ page }) => {
    await page.goto("/search?q=%D9%87%D9%88%D8%AF", { waitUntil: "networkidle" });
    const box = page.getByRole("combobox", { name: "جستجوی محصول" });
    await box.fill("هود");
    await box.press("Enter");
    await page.waitForURL(/search\?q=/);
    await page.locator("main").click({ position: { x: 5, y: 5 } });
    await page.keyboard.press("/");
    await expect(box).toBeFocused();
    await expect(page.getByRole("listbox", { name: "پیشنهادها" }).getByText("جستجوهای اخیر")).toBeVisible();
    await expect(page.getByRole("listbox", { name: "پیشنهادها" }).getByRole("option", { name: "هود", exact: true })).toBeVisible();
  });

  test("search works without JavaScript as a plain form", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, locale: "fa-IR", viewport: { width: 1366, height: 900 } });
    const page = await context.newPage();
    await page.goto("/");
    await page.getByRole("combobox", { name: "جستجوی محصول" }).fill("هود");
    await page.getByRole("button", { name: "جستجو", exact: true }).click();
    await expect(page).toHaveURL(/search\?q=/);
    await expect(page.locator(".ds-listing__grid > li").first()).toContainText("هود");
    await context.close();
  });
});

test.describe("compare", () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
  });

  test("ticking two products opens the comparison, and differences can be isolated", async ({ page }) => {
    await page.goto("/category/hoods", { waitUntil: "networkidle" });
    const ticks = page.getByRole("checkbox", { name: /مقایسه/ });
    await ticks.nth(0).check({ force: true });
    await expect(page.getByRole("region", { name: "مقایسه محصولات" })).toContainText("یک محصول دیگر");
    await ticks.nth(1).check({ force: true });
    await page.getByRole("region", { name: "مقایسه محصولات" }).getByRole("link", { name: "مقایسه" }).click();
    await page.waitForURL(/\/compare\?items=/);
    const rows = page.locator(".ds-compare__table tbody tr");
    const before = await rows.count();
    await page.getByRole("link", { name: "فقط تفاوت‌ها" }).click();
    await expect(page).toHaveURL(/diff=1/);
    expect(await rows.count()).toBeLessThan(before);
    await expect(page.locator(".ds-compare__table tbody tr:not([data-differs])")).toHaveCount(0);
  });

  test("a fourth product is refused", async ({ page }) => {
    await page.goto("/category/hoods", { waitUntil: "networkidle" });
    const ticks = page.getByRole("checkbox", { name: /مقایسه/ });
    for (let i = 0; i < 3; i++) await ticks.nth(i).check({ force: true });
    await ticks.nth(3).click({ force: true });
    await expect(page.getByText("حداکثر ۳ محصول را می‌توان مقایسه کرد.")).toBeVisible();
  });

  test("with fewer than two products it says what to do", async ({ page }) => {
    await page.goto("/compare?items=HOD-9001");
    await expect(page.getByRole("heading", { name: "برای مقایسه، دو محصول لازم است" })).toBeVisible();
  });
});

test.describe("request list", () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
  });

  test("add, change the quantity, remove, and the empty state returns", async ({ page }) => {
    await page.goto("/category/sinks", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "افزودن" }).first().click();
    await expect(page.getByRole("link", { name: /فهرست درخواست، ۱ مورد/ })).toBeVisible();
    await page.goto("/list", { waitUntil: "networkidle" });
    await expect(page.locator(".ds-list__row")).toHaveCount(1);
    await page.getByRole("button", { name: "زیاد کردن" }).click();
    await expect(page.locator(".ds-qty__value")).toHaveText("۲");
    await expect(page.locator(".ds-list__count")).toContainText("۲ عدد");
    await page.getByRole("button", { name: /^حذف/ }).click();
    await expect(page.getByRole("heading", { name: "فهرست درخواست شما خالی است" })).toBeVisible();
  });

  test("the form says what is wrong when it is empty", async ({ page }) => {
    await page.goto("/category/sinks", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "افزودن" }).first().click();
    await page.goto("/list", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "ارسال درخواست" }).click();
    await expect(page.locator(".ds-field__error").first()).toBeVisible();
  });
});
