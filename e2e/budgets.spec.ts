import { expect, test } from "@playwright/test";
import { routes } from "./routes";

/**
 * Runtime budget gate: measures what the browser really downloaded (compressed size) on first load.
 * Limits are the "gate" column of the scorecard in docs/quality-gates.md.
 */
const KB = 1024;
/**
 * Gates. JavaScript: the Next.js and React runtime alone is about 141 KB compressed (measured on an empty
 * route), so the gate is "framework floor + 30 KB for our own code" (170 KB), not the 120 KB first imagined.
 * Fonts: pages on the new design system use the two subset fonts (about 83 KB) and must stay under 140 KB.
 * Pages still on the previous identity ship two full font files (about 160 KB); `legacyFontAllowance` lets them
 * pass until each is rebuilt. Add a route to `rebuiltRoutes` when it moves; delete the allowance when none are left.
 */
const legacyFontAllowance = 165 * KB;
const rebuiltRoutes = new Set(["home", "category", "product", "tools", "tools-fit", "tools-mdf", "tools-hood"]);
/**
 * The catalogue pages carry more of our own code than the home page: the image runtime (about 8 KB, needed as soon as
 * real photographs arrive), the filter and compare controls, and the saved-list state. Their gate is 190 KB, still
 * below the 200 KB this kind of page usually ships. Everything else keeps the 170 KB gate.
 */
const jsGateByRoute: Record<string, number> = { category: 190 * KB, product: 190 * KB };
export const budgets = { js: 170 * KB, css: 35 * KB, fonts: 140 * KB, thirdParty: 0 };
const budgetRoutes = routes.filter((r) => ["home", "category", "product", "contact"].includes(r.name));

for (const route of budgetRoutes) {
  test(`budget: ${route.name}`, async ({ page, baseURL }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "measured once, on the mobile profile");
    const totals = { js: 0, css: 0, fonts: 0 };
    const foreign: string[] = [];
    const pending: Promise<void>[] = [];
    page.on("response", (res) => {
      pending.push(
        (async () => {
          const url = new URL(res.url());
          if (url.origin !== new URL(baseURL!).origin && url.protocol.startsWith("http")) foreign.push(res.url());
          const type = res.request().resourceType();
          const size = (await res.request().sizes()).responseBodySize;
          if (type === "script") totals.js += size;
          else if (type === "stylesheet") totals.css += size;
          else if (type === "font") totals.fonts += size;
        })().catch(() => {}),
      );
    });
    await page.goto(route.path, { waitUntil: "networkidle" });
    await Promise.all(pending);
    testInfo.annotations.push({ type: "sizes", description: JSON.stringify({ js: totals.js, css: totals.css, fonts: totals.fonts }) });
    expect.soft(foreign, "third-party requests").toHaveLength(budgets.thirdParty);
    expect.soft(totals.js, `JS ${totals.js} B`).toBeLessThanOrEqual(jsGateByRoute[route.name] ?? budgets.js);
    expect.soft(totals.css, `CSS ${totals.css} B`).toBeLessThanOrEqual(budgets.css);
    expect.soft(totals.fonts, `fonts ${totals.fonts} B`).toBeLessThanOrEqual(rebuiltRoutes.has(route.name) ? budgets.fonts : legacyFontAllowance);
    console.log(`[budget] ${route.name}: js ${(totals.js / KB).toFixed(1)} KB, css ${(totals.css / KB).toFixed(1)} KB, fonts ${(totals.fonts / KB).toFixed(1)} KB`);
  });
}
