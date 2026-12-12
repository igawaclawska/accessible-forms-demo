import { defineConfig, devices } from "@playwright/test";

const PORT = 4174;

// Browser tests run against the production build, so they see the same base
// path, routes and CSS as the live site.
export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}/accessible-forms-demo/`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm exec vite build && pnpm exec vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/accessible-forms-demo/`,
    // Always build fresh, so the tests never run against an old dist/.
    reuseExistingServer: false,
  },
});
