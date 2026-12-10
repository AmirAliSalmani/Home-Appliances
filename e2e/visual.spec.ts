import { expect, test } from "@playwright/test";
import { routes } from "./routes";

for (const route of routes) {
  test(`visual: ${route.name}`, async ({ page }) => {
    await page.goto(route.path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${route.name}.png`, { fullPage: true });
  });
}
