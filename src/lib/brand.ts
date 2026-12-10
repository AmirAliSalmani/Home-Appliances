/**
 * Brand tokens as data. The same values live in src/app/globals.css as CSS variables;
 * `brand.test.ts` checks that every text/background pairing used on the site passes WCAG AA,
 * so changing a colour here and in the CSS cannot silently break readability.
 */
export const palette = {
  cream50: "#fcfaf6",
  cream100: "#f6f1e8",
  cream200: "#ece4d5",
  line: "#e0d6c4",
  ink: "#11181c",
  inkSoft: "#4a595f",
  petrol950: "#071f26",
  petrol900: "#0b2a33",
  petrol800: "#0f3a46",
  petrol700: "#16515f",
  petrol600: "#1d6a7b",
  copper700: "#9c4421",
  copper600: "#b9552a",
  copper500: "#d06f3f",
  copper300: "#f2b790",
  copper100: "#fbe6d8",
  steel100: "#eef1f2",
  steel200: "#dde3e6",
  steel400: "#93a0a7",
  ok: "#1f7a4d",
  warn: "#9a6212",
  bad: "#b13a3a",
  white: "#ffffff",
} as const;

export type Pair = { name: string; fg: keyof typeof palette; bg: keyof typeof palette; large?: boolean };

/** Every text-on-background combination the design actually uses. */
export const pairs: Pair[] = [
  { name: "Body text on page", fg: "ink", bg: "cream50" },
  { name: "Secondary text on page", fg: "inkSoft", bg: "cream50" },
  { name: "Secondary text on alt section", fg: "inkSoft", bg: "cream100" },
  { name: "Text on dark hero", fg: "cream50", bg: "petrol800" },
  { name: "Accent text on dark hero", fg: "copper300", bg: "petrol800" },
  { name: "Accent text on deepest panel", fg: "copper300", bg: "petrol950" },
  { name: "Button label on copper", fg: "white", bg: "copper600" },
  { name: "Button label on copper (hover)", fg: "white", bg: "copper700" },
  { name: "Link / emphasis on page", fg: "copper700", bg: "cream50" },
  { name: "In stock badge", fg: "ok", bg: "cream50" },
  { name: "On order badge", fg: "warn", bg: "cream50" },
  { name: "Out of stock badge", fg: "bad", bg: "cream50" },
  { name: "Footer text", fg: "cream200", bg: "petrol950" },
];
