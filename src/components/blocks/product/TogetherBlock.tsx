"use client";

import { Button } from "@/components/ui/Button";
import { useShop } from "@/components/features/shop/ShopProvider";

/** Adds a whole set to the request list in one press. Already-listed items are not added twice. */
export function AddAllButton({ items }: { items: { sku: string; slug: string; name: string }[] }) {
  const { add, has, ready } = useShop();
  const missing = items.filter((i) => !has(i.sku));
  const allIn = ready && missing.length === 0;
  return (
    <Button variant="secondary" size="m" icon="list" disabled={allIn} onClick={() => missing.forEach((i) => add(i))}>
      {allIn ? "همه در فهرست هستند" : "افزودن همه به فهرست"}
    </Button>
  );
}
