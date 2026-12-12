import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "./routes";

/**
 * Accessibility gate: axe-core against WCAG 2.2 A and AA rules on every route.
 * Zero violations is the target. Known violations of the pre-redesign pages are listed in
 * `e2e/a11y-known.ts` with a reason, so new problems still fail the build; that list only shrinks.
 */
import { knownViolations } from "./a11y-known";

for (const route of routes) {
  test(`a11y: ${route.name}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop" && testInfo.project.name !== "mobile", "desktop and mobile only");
    await page.goto(route.path, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    const allowed = new Set(knownViolations[route.name] ?? []);
    const unexpected = results.violations.filter((v) => !allowed.has(v.id));
    expect(
      unexpected.map((v) => `${v.id}: ${v.help} (${v.nodes.length} nodes) ${v.nodes[0]?.target.join(" ")}`),
    ).toEqual([]);
  });
}
