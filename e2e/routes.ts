/** Routes covered by the quality gates. Keep in step with docs/sitemap.md as pages are added. */
export const routes = [
  { name: "home", path: "/" },
  { name: "products", path: "/products" },
  { name: "category", path: "/category/sinks" },
  { name: "product", path: "/product/sample-sink-double-bowl-120" },
  { name: "search", path: "/search?q=%D8%B3%DB%8C%D9%86%DA%A9" },
  { name: "compare", path: "/compare" },
  { name: "list", path: "/list" },
  { name: "contact", path: "/contact" },
  { name: "policy", path: "/policies/shipping" },
  { name: "design", path: "/design" },
  { name: "components", path: "/design/components" },
  { name: "hero", path: "/design/hero" },
  { name: "not-found", path: "/this-page-does-not-exist" },
] as const;
