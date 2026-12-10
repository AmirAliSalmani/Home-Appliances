import { formatToman } from "@/lib/persian";

export function Price({ amount, large = false }: { amount: number | null; large?: boolean }) {
  if (amount === null) return <span className={large ? "price price--ask price--large" : "price price--ask"}>تماس بگیرید</span>;
  return <span className={large ? "price price--large" : "price"}>{formatToman(amount)}</span>;
}
