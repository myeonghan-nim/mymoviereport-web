import { defineConfig } from "@playwright/test";

// Runs against the whole site as compose.yaml brings it up.
export default defineConfig({
  testDir: "e2e",
  use: { baseURL: process.env.BASE_URL ?? "http://localhost:3000" },
});
