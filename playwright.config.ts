import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Directory where test files are located
  testDir: "./tests",

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI
  retries: process.env.CI ? 1 : 0,

  // Reporter: "html" generates a beautiful visual report; "list" logs to console
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],

  use: {
    // Base URL for all navigation calls (e.g. page.goto('/'))
    baseURL: "https://www.saucedemo.com",

    // Capture screenshot only on test failure
    screenshot: "only-on-failure",

    // Record a video only when retrying a failed test
    video: "retain-on-failure",

    // Collect trace on first retry — useful for debugging in the HTML report
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
