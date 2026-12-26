import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        // CI runs the production build: `next dev` compiles each
        // route on first hit, so page.goto("load") times out on a
        // cold runner (12/33 specs locally). NEXT_PUBLIC_* env is
        // inlined at build time, and webServer inherits this
        // process's env, so the CI API URL still applies. The app is
        // output:"export", so `next start` refuses; serve the
        // static out/ directory (clean-URL .html resolution).
        command: process.env.CI
          ? "npm run build && npx --yes serve@14 out --listen 3000 --no-clipboard"
          : "npm run dev",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
      },
});
