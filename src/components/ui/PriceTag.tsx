import { formatToman } from "@/lib/persian";
import "./PriceTag.css";

/**
 * A price in Toman, or "تماس بگیرید" when the price is given by phone.
 * Vazirmatn with tabular figures keeps digits aligned (and the Persian zero, a dot, readable).
 */
export function PriceTag({ amount, size = "m" }: { amount: number | null; size?: "m" | "l" }) {
  if (amount === null) return <span className={`ds-price ds-price--ask ds-price--${size}`}>تماس بگیرید</span>;
  return <span className={`ds-price ds-price--${size}`}>{formatToman(amount)}</span>;
}
