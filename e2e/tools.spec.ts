import { expect, test } from "@playwright/test";

/** The three buying tools: each gives an answer you can explain, keeps it in the address, and ends with an action. */
test.describe("tools", () => {
  test.beforeEach(async ({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "same behaviour on every size");
  });

  test("the index links to all three tools", async ({ page }) => {
    await page.goto("/tools", { waitUntil: "networkidle" });
    for (const name of ["آیا جا می‌شود؟", "برآورد ورق MDF", "کدام هود؟"]) {
      await expect(page.getByRole("heading", { name, level: 2 })).toBeVisible();
    }
  });

  test("fit: the answer follows the numbers and is kept in the address", async ({ page }) => {
    await page.goto("/tools/fit", { waitUntil: "networkidle" });
    await page.getByRole("textbox", { name: /عرض/ }).fill("200");
    await page.getByRole("textbox", { name: /عمق/ }).fill("80");
    await expect(page.getByRole("status").filter({ hasText: "جا می‌شود" }).first()).toBeVisible();
    await expect(page).toHaveURL(/w=200/);
    // A shared link reopens the same answer.
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByRole("textbox", { name: /عرض/ })).toHaveValue("200");
  });

  test("fit: switching to ovens asks for height too", async ({ page }) => {
    await page.goto("/tools/fit?c=ovens", { waitUntil: "networkidle" });
    await expect(page.getByRole("textbox", { name: /ارتفاع/ })).toBeVisible();
  });

  test("mdf: counts sheets, warns about a piece that is too big, and adds the sheets to the list", async ({ page }) => {
    await page.goto("/tools/mdf", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 2, name: /ورق نیاز دارید/ })).toBeVisible();
    await expect(page.getByRole("img", { name: /چیدمان ورق/ }).first()).toBeVisible();
    await page.getByRole("button", { name: "افزودن قطعه" }).click();
    const row = page.getByRole("group", { name: "قطعه ۴" });
    await row.getByRole("textbox", { name: "عرض" }).fill("500");
    await row.getByRole("textbox", { name: "ارتفاع" }).fill("500");
    await expect(page.getByText("قطعه‌ی بزرگ‌تر از ورق")).toBeVisible();
    await page.getByRole("button", { name: /به فهرست درخواست/ }).click();
    await page.goto("/list", { waitUntil: "networkidle" });
    await expect(page.getByRole("main").getByText(/ورق MDF/).first()).toBeVisible();
  });

  test("hood: shows its working and matches hoods to the need", async ({ page }) => {
    await page.goto("/tools/hood", { waitUntil: "networkidle" });
    const heading = page.getByRole("heading", { level: 2, name: /قدرت مکش لازم/ });
    await expect(heading).toContainText("۳۵۰");
    await page.getByLabel("آشپزخانه به پذیرایی باز است").check();
    await expect(heading).toContainText("۴۵۰");
    await expect(page.getByRole("heading", { level: 2, name: "هودهای مناسب" })).toBeVisible();
    await expect(page.getByRole("listitem").filter({ hasText: "مترمکعب بر ساعت" }).first()).toBeVisible();
  });
});
