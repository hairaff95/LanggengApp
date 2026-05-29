import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Unused vars and imports are caught by TypeScript; disable ESLint dupe
      "@typescript-eslint/no-unused-vars": "off",
      "no-unused-vars": "off",
      // Allow img tags without alt in non-strict mode
      "jsx-a11y/alt-text": "warn",
    },
  },
];

export default eslintConfig;
