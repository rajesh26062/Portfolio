import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 120_000,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: ".local-tools/playwright-results.json" }]],
  outputDir: ".local-tools/playwright-output",
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], channel: "chromium", launchOptions: { args: ["--disable-gpu"] } } },
    ...(process.env.PORTFOLIO_WEBKIT ? [{ name: "webkit", use: devices["Desktop Safari"] }] : []),
  ],
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
