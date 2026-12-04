import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Resolve the "@/..." alias from tsconfig.json.
    tsconfigPaths: true,
  },
  test: {
    environment: "node",
    // e2e/ holds Playwright specs, which run with `pnpm test:e2e`.
    exclude: [...configDefaults.exclude, "e2e/**"],
  },
});
