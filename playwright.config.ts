import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4192";
export default defineConfig({
  testDir: "tests/e2e",
  workers: 3,
  expect: { timeout: 8000 },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4192 --strictPort",
    url: baseURL,
  },
  use: { baseURL, reducedMotion: "reduce" },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        launchOptions: { executablePath: process.env.CHROMIUM_PATH },
      },
    },
    { name: "firefox", use: { browserName: "firefox" } },
    {
      name: "webkit",
      use: {
        browserName: "webkit",
        launchOptions: { executablePath: process.env.WEBKIT_PATH },
      },
    },
  ],
});
