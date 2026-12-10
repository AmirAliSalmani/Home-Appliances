import { expect, test } from "@playwright/test";

/**
 * Keyboard and behaviour checks for the interactive components, on the internal showcase page.
 * These are the contracts the real pages rely on: focus goes in, Escape comes out, focus returns.
 */
test.describe("components", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "keyboard behaviour is the same on every size; run once");
    await page.goto("/design/components", { waitUntil: "networkidle" });
  });

  test("dialog traps focus, closes with Escape and returns focus", async ({ page }) => {
    const opener = page.getByRole("button", { name: "باز کردن پنجره" });
    await opener.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "حذف از فهرست" });
    await expect(dialog).toBeVisible();
    // The page behind is inert: focus is either inside the dialog or (when the browser hands it to its own UI) on the body, never on the page.
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Tab");
      const where = await page.evaluate(() => {
        const a = document.activeElement;
        return !a || a === document.body ? "body" : a.closest("dialog") ? "dialog" : "page";
      });
      expect(where).not.toBe("page");
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("dialog closes on backdrop click", async ({ page }) => {
    await page.getByRole("button", { name: "باز کردن کشو" }).click();
    const drawer = page.getByRole("dialog", { name: "فیلتر محصولات" });
    await expect(drawer).toBeVisible();
    // In RTL the drawer sits on the left, so the backdrop is on the right.
    const width = page.viewportSize()?.width ?? 1366;
    await page.mouse.click(width - 10, 300);
    await expect(drawer).toBeHidden();
  });

  test("tabs move with arrow keys in reading direction and have one tab stop", async ({ page }) => {
    const tabs = page.getByRole("tab");
    await tabs.first().focus();
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    // RTL: the left arrow is "next".
    await page.keyboard.press("ArrowLeft");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(1)).toBeFocused();
    await page.keyboard.press("End");
    await expect(tabs.nth(2)).toBeFocused();
    await page.keyboard.press("Home");
    await expect(tabs.first()).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute("tabindex", "-1");
  });

  test("header menu opens as a button, closes with Escape", async ({ page }) => {
    const trigger = page.locator(".ds-demo-frame").getByRole("button", { name: "سینک", exact: true });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".ds-demo-frame .ds-header__mega-link").first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("accordion opens one item at a time when exclusive", async ({ page }) => {
    const items = page.locator(".ds-accordion__item");
    await items.nth(0).locator("summary").click();
    await items.nth(1).locator("summary").click();
    await expect(items.nth(0)).not.toHaveAttribute("open", "");
    await expect(items.nth(1)).toHaveAttribute("open", "");
  });

  test("carousel arrows scroll the track and update their disabled state", async ({ page }) => {
    const prev = page.getByRole("button", { name: "قبلی" }).last();
    const next = page.getByRole("button", { name: "بعدی" }).last();
    await expect(prev).toBeDisabled();
    await next.click();
    await expect(prev).toBeEnabled({ timeout: 3000 });
  });

  test("toast is announced through a live region and then goes away", async ({ page }) => {
    await page.getByRole("button", { name: "پیام موفقیت" }).click();
    const region = page.locator(".ds-toasts");
    await expect(region).toHaveAttribute("aria-live", "polite");
    await expect(region).toContainText("فهرست شما ذخیره شد");
    await region.getByRole("button", { name: "بستن پیام" }).click();
    await expect(region).not.toContainText("فهرست شما ذخیره شد");
  });

  test("number stepper accepts Persian digits and clamps", async ({ page }) => {
    const input = page.getByRole("spinbutton", { name: /تعداد/ }).or(page.getByLabel("تعداد"));
    await input.first().fill("۹۹");
    await input.first().blur();
    await expect(input.first()).toHaveValue(/20|۲۰/);
  });
});
