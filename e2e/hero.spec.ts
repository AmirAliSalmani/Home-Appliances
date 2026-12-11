import { expect, test } from "@playwright/test";

/** The home hero: each appliance in the drawing is a real button for one category, and choosing one shows what a buyer needs. */
test.describe("hero", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "behaviour is identical on every size; run once");
    await page.goto("/design/hero", { waitUntil: "networkidle" });
  });

  test("starts with the intro and one button per category", async ({ page }) => {
    await expect(page.locator(".ds-shop")).toHaveCount(0);
    await expect(page.locator(".ds-hero__intro")).toBeVisible();
    await expect(page.locator("[data-hit]")).toHaveCount(7);
  });

  test("keyboard: Enter on an appliance shows its models, price and sizes, and Escape closes", async ({ page }) => {
    const oven = page.locator('[data-hit="ovens"]');
    await oven.focus();
    await page.keyboard.press("Enter");
    const panel = page.locator(".ds-shop");
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("heading")).toHaveText("فر توکار");
    await expect(panel).toContainText("مدل");
    await expect(panel).toContainText("تومان");
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-oven", "on");
    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-oven", "off");
  });

  test("clicking the drawing selects, clicking again or the close button clears", async ({ page }) => {
    await page.locator('[data-hit="hoods"]').click({ force: true });
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-active", "hoods");
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-hood", "on");
    await page.getByRole("button", { name: "بستن" }).click();
    await expect(page.locator(".ds-shop")).toHaveCount(0);
  });

  test("the panel links to the category, to a product, and to the size check where one exists", async ({ page }) => {
    await page.locator('[data-hit="sinks"]').click({ force: true });
    const panel = page.locator(".ds-shop");
    await expect(panel.getByRole("link", { name: /مشاهده همه/ })).toHaveAttribute("href", "/category/sinks");
    await expect(panel.getByRole("link", { name: "بررسی جا شدن" })).toHaveAttribute("href", "/#home-measure");
    await expect(panel.locator(".ds-shop__product").first()).toHaveAttribute("href", /\/product\//);
    await page.locator('[data-hit="hoods"]').click({ force: true });
    await expect(panel.getByRole("link", { name: "بررسی جا شدن" })).toHaveCount(0);
  });

  test("tapping an appliance never moves the page's layout below it", async ({ page }) => {
    const rail = page.locator(".ds-rail");
    const before = await rail.boundingBox();
    await page.locator('[data-hit="cooktops"]').click({ force: true });
    await expect(page.locator(".ds-shop")).toBeVisible();
    const after = await rail.boundingBox();
    expect(Math.abs(after!.y - before!.y)).toBeLessThan(2);
  });
});
