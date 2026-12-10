import { expect, test } from "@playwright/test";

/** The Living Kitchen hero: every appliance is a real button, state is announced, and it respects settings. */
test.describe("hero", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "behaviour is identical on every size; run once");
    await page.goto("/design/hero", { waitUntil: "networkidle" });
  });

  test("each appliance toggles with aria-pressed and is announced", async ({ page }) => {
    const kitchen = page.locator(".ds-kitchen");
    const status = page.locator(".ds-kitchen [role=status]");
    const flame = page.getByRole("button", { name: "شعله", exact: true });
    await expect(flame).toHaveAttribute("aria-pressed", "false");
    await flame.focus();
    await page.keyboard.press("Enter");
    await expect(flame).toHaveAttribute("aria-pressed", "true");
    await expect(kitchen).toHaveAttribute("data-flame", "on");
    await expect(status).toHaveText("شعله روشن شد");
    await page.keyboard.press("Space");
    await expect(kitchen).toHaveAttribute("data-flame", "off");
    await expect(status).toHaveText("شعله خاموش شد");
  });

  test("clicking the drawing does the same as the button", async ({ page }) => {
    await page.locator('[data-hit="hood"]').click({ force: true });
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-hood", "on");
    await expect(page.getByRole("button", { name: "هود", exact: true })).toHaveAttribute("aria-pressed", "true");
  });

  test("the water stops by itself after four seconds", async ({ page }) => {
    await page.getByRole("button", { name: "شیر آب", exact: true }).click();
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-tap", "on");
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-tap", "off", { timeout: 6000 });
  });

  test("finish picker is a radio group, repaints, and is remembered for the visit", async ({ page }) => {
    const oak = page.getByRole("radio", { name: "بلوط روشن" });
    await oak.check({ force: true });
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-finish", "oak");
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-finish", "oak");
    await expect(page.getByRole("radio", { name: "بلوط روشن" })).toBeChecked();
  });

  test("with reduced motion the scene stays still on arrival", async ({ page }) => {
    // The suite runs with reduced motion on, so the page from beforeEach is the case under test.
    await page.waitForTimeout(1500);
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-flame", "off");
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-hood", "off");
  });

  test("first visit plays the entrance once: hood light, then flame", async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ reducedMotion: "no-preference", baseURL });
    const page = await ctx.newPage();
    await page.goto("/design/hero", { waitUntil: "networkidle" });
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-hood", "on", { timeout: 3000 });
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-flame", "on", { timeout: 3000 });
    // A second load in the same tab does not replay it.
    await page.getByRole("button", { name: "شعله", exact: true }).click();
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForTimeout(1600);
    await expect(page.locator(".ds-kitchen")).toHaveAttribute("data-flame", "off");
    await ctx.close();
  });
});
