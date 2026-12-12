import { expect, test } from "@playwright/test";

/** The trust and content pages: contact, policies, about, guides, and the page for a wrong address. */
test.describe("content pages", () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
  });

  test("contact: a product link fills in the message, and sending confirms", async ({ page }) => {
    await page.goto("/contact?sku=SNK-1201&name=%D8%B3%DB%8C%D9%86%DA%A9", { waitUntil: "networkidle" });
    await expect(page.getByRole("textbox", { name: /پیام/ })).toHaveValue(/SNK-1201/);
    await page.getByRole("textbox", { name: "نام و نام خانوادگی" }).fill("علی رضایی");
    await page.getByRole("textbox", { name: "شماره تماس" }).fill("09121234567");
    await page.getByRole("button", { name: "ارسال درخواست" }).click();
    await expect(page.getByText("درخواست شما ثبت شد")).toBeVisible();
  });

  test("contact: an empty form says what is missing next to the fields", async ({ page }) => {
    await page.goto("/contact", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "ارسال درخواست" }).click();
    await expect(page.locator(".ds-field__error").first()).toBeVisible();
  });

  test("contact: the out-of-stock link asks to be told when it arrives", async ({ page }) => {
    await page.goto("/contact?sku=OVN-1&name=x&notify=1", { waitUntil: "networkidle" });
    await expect(page.getByRole("textbox", { name: /پیام/ })).toHaveValue(/موجود شد/);
  });

  test("a policy page lists the other policies", async ({ page }) => {
    await page.goto("/policies/shipping", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("ارسال و تحویل");
    await expect(page.getByRole("navigation", { name: "صفحات راهنما" }).getByRole("link", { name: "گارانتی" })).toBeVisible();
  });

  test("guides lead to a tool and to products", async ({ page }) => {
    await page.goto("/guides", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: /چه سینکی بخریم/ }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("سینک");
    await expect(page.getByRole("link", { name: "بررسی جا شدن سینک در کابینت" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: /موجود/ })).toBeVisible();
  });

  test("a wrong address offers the categories and search", async ({ page }) => {
    const res = await page.goto("/no-such-page", { waitUntil: "networkidle" });
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("پیدا نشد");
    await expect(page.getByRole("link", { name: "سینک ظرفشویی" }).first()).toBeVisible();
  });
});
