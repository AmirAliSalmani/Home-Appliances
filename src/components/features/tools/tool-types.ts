import type { Availability } from "@/lib/catalog";

/** The few product fields a tool needs, so a tool page sends the browser a short list instead of whole products. */
export interface ToolProduct {
  slug: string;
  sku: string;
  name: string;
  brand: string;
  categorySlug: string;
  priceToman: number | null;
  availability: Availability;
  widthCm?: number;
  depthCm?: number;
  heightCm?: number;
  /** Hoods: suction in cubic metres per hour. */
  suction?: number;
}
