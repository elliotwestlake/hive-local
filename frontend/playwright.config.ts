import { defineConfig, devices } from "@playwright/test";

// Panel smoke test: loads the committed bundle in the screenshot harness, once per scene.
// Run with `npm test` after `npm run build` (it tests what's in custom_components/).
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
