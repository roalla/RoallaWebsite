import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  { ignores: [".next/**", "node_modules/**", "test-results/**", "playwright-report/**", "public/**"] },
  ...compat.extends("next/core-web-vitals"),
  {
    files: ["src/__tests__/**", "**/*.test.{ts,tsx}"],
    rules: { "react/display-name": "off" },
  },
];

export default config;
