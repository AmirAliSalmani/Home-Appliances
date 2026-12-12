/** Routes covered by the quality gates. Keep in step with docs/sitemap.md as pages are added. */
export const routes = [
  { name: "home", path: "/" },
  { name: "products", path: "/products" },
  { name: "category", path: "/category/sinks" },
  { name: "category-filtered", path: "/category/hoods?type=%D9%85%D9%88%D8%B1%D8%A8&stock=in-stock" },
  { name: "category-empty", path: "/category/hoods?type=%D9%85%D9%88%D8%B1%D8%A8&width=%DB%B9%DB%B0%20%D8%B3%D8%A7%D9%86%D8%AA%DB%8C%E2%80%8C%D9%85%D8%AA%D8%B1&stock=on-order" },
  { name: "product", path: "/product/sample-sink-double-bowl-120" },
  { name: "search", path: "/search?q=%D8%B3%DB%8C%D9%86%DA%A9" },
  { name: "compare", path: "/compare" },
  { name: "compare-filled", path: "/compare?items=HOD-9001,HOD-6002,HOD-9003" },
  { name: "list", path: "/list" },
  { name: "contact", path: "/contact" },
  { name: "policy", path: "/policies/shipping" },
  { name: "design", path: "/design" },
  { name: "components", path: "/design/components" },
  { name: "hero", path: "/design/hero" },
  { name: "not-found", path: "/this-page-does-not-exist" },
] as const;
