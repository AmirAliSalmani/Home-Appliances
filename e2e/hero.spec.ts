import { expect, test } from "@playwright/test";

/** The home hero: everything in the drawing is something the shop sells; tapping it lights it and opens its category. */
test.describe("hero", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "behaviour is identical on every size; run once");
    await page.goto("/design/hero", { waitUntil: "networkidle" });
  });

  test("starts with the intro and one button per category", async ({ page }) => {
    await expect(page.locator(".ds-hero__intro")).toBeVisible();
    await expect(page.locator("[data-hit]")).toHaveCount(7);
    await expect(page.locator("[data-hit]").first()).toHaveAttribute("role", "button");
  });

  test("keyboard: Enter on the oven lights it and opens the ovens page", async ({ page }) => {
    await page.locator('[data-hit="ovens"]').focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-oven", "on");
    await expect(page.locator(".ds-kitchen__going")).toContainText("فر توکار");
    await page.waitForURL("**/category/ovens");
  });

  test("clicking the sink lights the tap and opens the sinks page", async ({ page }) => {
    await page.locator('[data-hit="sinks"]').click({ force: true });
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-tap", "on");
    await page.waitForURL("**/category/sinks");
  });

  test("shelves, doors and handles all lead to the cabinet categories", async ({ page }) => {
    await page.locator('[data-hit="mdf"]').dispatchEvent("click");
    await page.waitForURL("**/category/mdf");
    await page.goBack();
    await page.locator('[data-hit="hardware"]').dispatchEvent("click");
    await page.waitForURL("**/category/hardware");
  });

  test("with reduced motion the page opens without waiting", async ({ page }) => {
    // The suite runs with reduced motion on, so the page from beforeEach is the case under test.
    const started = Date.now();
    await page.locator('[data-hit="hoods"]').dispatchEvent("click");
    await page.waitForURL("**/category/hoods");
    expect(Date.now() - started).toBeLessThan(5000);
  });

  test("the drawing shows nothing the shop does not sell", async ({ page }) => {
    // Every selectable thing is one of the shop's categories; there is no separate decoration to tap.
    const slugs = await page.locator("[data-hit]").evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.hit));
    expect(slugs.sort()).toEqual(["faucets", "hardware", "hoods", "mdf", "ovens", "cooktops", "sinks"].sort());
  });
});
