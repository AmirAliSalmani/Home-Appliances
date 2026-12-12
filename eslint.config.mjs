import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", ".next-lh/**", ".lighthouseci/**", "playwright-report/**", "test-results/**", "node_modules/**", "next-env.d.ts", "coverage/**"] },
];

export default config;
