export type Availability = "in-stock" | "on-order" | "out-of-stock";
export type InstallationNeed = "none" | "recommended" | "required";

export interface Category {
  slug: string;
  name: string;
  /** One sentence shown on cards and used as meta description. */
  summary: string;
  /** Longer copy shown at the top of the category page (paragraphs). */
  intro: string[];
  order: number;
}

export interface Dimensions {
  widthCm: number;
  depthCm: number;
  heightCm: number;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Product {
  /** URL slug. Must be unique and stable once published. */
  slug: string;
  /** The store's own product code, used for inquiries and (later) accounting sync. */
  sku: string;
  name: string;
  brand: string;
  categorySlug: string;
  summary: string;
  description: string[];
  /** Price in Toman, or null when the price is given by phone / quote. */
  priceToman: number | null;
  availability: Availability;
  dimensions?: Dimensions;
  weightKg?: number;
  installation: InstallationNeed;
  warrantyMonths?: number;
  features: string[];
  specs: SpecRow[];
  /** Image paths under /public, first one is the main image. Empty -> neutral placeholder. */
  images: string[];
  /** Slugs of products usually bought with this one (a sink with its faucet, a hood with its cooktop). Set by hand. */
  pairsWith?: string[];
  /** Marks demo data. Real data must set this to false. */
  isSample: boolean;
}

export type SortKey = "newest" | "price-asc" | "price-desc";

export interface ProductQuery {
  categorySlug?: string;
  brand?: string;
  availability?: Availability;
  sort?: SortKey;
  text?: string;
}
