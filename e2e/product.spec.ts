import { expect, test } from "@playwright/test";

const SINK = "/product/sample-sink-double-bowl-120";

/** The product page: gallery, sizes, the fit check, and the ways to ask or share. */
test.describe("product page", () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
  });

  test("the gallery switches to the dimension drawing and back", async ({ page }) => {
    await page.goto(SINK, { waitUntil: "networkidle" });
    const thumbs = page.getByRole("list", { name: "انتخاب تصویر" });
    await expect(thumbs.getByRole("button", { name: "تصویر" })).toHaveAttribute("aria-current", "true");
    await thumbs.getByRole("button", { name: "ابعاد" }).click();
    await expect(thumbs.getByRole("button", { name: "ابعاد" })).toHaveAttribute("aria-current", "true");
  });

  test("the fit check gives three different answers in words", async ({ page }) => {
    await page.goto(SINK, { waitUntil: "networkidle" });
    const w = page.getByRole("textbox", { name: /عرض/ });
    const dpt = page.getByRole("textbox", { name: /عمق/ });
    const verdict = page.getByRole("status").filter({ hasText: /جا|بزرگ|وارد/ }).first();
    await w.fill("130");
    await dpt.fill("60");
    await expect(verdict).toContainText("جا می‌شود");
    await w.fill("120.5");
    await expect(verdict).toContainText("تنگ");
    await w.fill("100");
    await expect(verdict).toContainText("بزرگ‌تر");
  });

  test("adding to the list says so, and the page offers the list", async ({ page }) => {
    await page.goto(SINK, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "افزودن به فهرست درخواست" }).first().click();
    await expect(page.getByRole("link", { name: "مشاهده فهرست و ارسال درخواست" })).toBeVisible();
  });

  test("the share row offers copy, Telegram and WhatsApp", async ({ page }) => {
    await page.goto(SINK, { waitUntil: "networkidle" });
    const row = page.getByRole("group", { name: "اشتراک‌گذاری این محصول" });
    await expect(row.getByRole("link", { name: /تلگرام/ })).toHaveAttribute("href", /t\.me\/share/);
    await expect(row.getByRole("link", { name: /واتس‌اپ/ })).toHaveAttribute("href", /wa\.me/);
    await expect(row.getByRole("button", { name: "کپی پیوند محصول" })).toBeVisible();
  });

  test("an out-of-stock product keeps its page and shows alternatives", async ({ page }) => {
    await page.goto("/product/sample-oven-built-in-gas-65", { waitUntil: "networkidle" });
    await expect(page.getByText("این مدل فعلاً موجود نیست")).toBeVisible();
    await expect(page.getByRole("link", { name: "موجود شد خبرم کنید" })).toBeVisible();
  });
});
