import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end quality gates: visual regression, accessibility (axe) and runtime budgets.
 * Runs against a production build (`npm run build && npm run test:e2e`), never the dev server,
 * because budgets and timings only mean something for the real build.
 * Chromium only: it is what Lighthouse uses and what most of the audience has.
 */
const port = Number(process.env.E2E_PORT ?? 3100);

export default defineConfig({
  testDir: "./e2e",
  snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: "disabled", caret: "hide" } },
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    locale: "fa-IR",
    timezoneId: "Asia/Tehran",
    reducedMotion: "reduce",
    trace: "off",
  },
  projects: [
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 360, height: 800 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "desktop", use: { viewport: { width: 1366, height: 900 } } },
  ],
  webServer: {
    command: `node scripts/serve-standalone.mjs`,
    url: `http://127.0.0.1:${port}`,
    env: { PORT: String(port), HOSTNAME: "127.0.0.1", DEMO_MODE: "true" },
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
