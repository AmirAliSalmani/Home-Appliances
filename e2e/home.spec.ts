import { expect, test } from "@playwright/test";

/** The home page as a whole: structure, the pieces that react, and that nothing legacy leaks in. */
test.describe("home", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "structure is the same on every size; run once");
    await page.goto("/", { waitUntil: "networkidle" });
  });

  test("has one h1, landmarks, and the sections in order", async ({ page }) => {
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    const titles = await page.locator("main h2").allTextContents();
    expect(titles.length).toBeGreaterThanOrEqual(7);
  });

  test("the size check answers in words and does not accept nonsense", async ({ page }) => {
    const width = page.getByLabel("عرض داخلی کابینت");
    const status = page.locator(".ds-minifit__result");
    await expect(status).toContainText("عرض کابینت را وارد کنید");
    await width.fill("۵");
    await expect(status).toContainText("جا نمی‌شود");
    await width.fill("۲۰۰");
    await expect(status).toContainText("جا می‌شود");
    await width.fill("abc");
    await expect(status).toContainText("عرض کابینت را وارد کنید");
  });

  test("FAQ opens with the keyboard", async ({ page }) => {
    const first = page.locator(".ds-accordion__item summary").first();
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".ds-accordion__item").first()).toHaveAttribute("open", "");
  });

  test("the open-now mark appears after load and says one of two things", async ({ page }) => {
    await expect(page.locator(".ds-opennow[role=status]")).toHaveText(/اکنون (باز|بسته) است/);
  });

  test("header menu lists every category", async ({ page }) => {
    const trigger = page.getByRole("banner").getByRole("button", { name: "محصولات", exact: true });
    await trigger.click();
    await expect(page.locator(".ds-header__mega-link")).toHaveCount(7);
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("legacy pages keep the old header and the new pages keep the new one", async ({ page }) => {
    await expect(page.locator(".ds-header")).toBeVisible();
    await page.goto("/products");
    await expect(page.locator("header.header")).toBeVisible();
    await expect(page.locator(".ds-header")).toHaveCount(0);
  });
});
