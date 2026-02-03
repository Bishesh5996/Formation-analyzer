import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@testing-library/jest-dom/matchers": fileURLToPath(
        new URL("./node_modules/@testing-library/jest-dom/dist/matchers.js", import.meta.url)
      )
    }
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.js"]
  }
});
