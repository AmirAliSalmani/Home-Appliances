import { listCategories } from "@/lib/catalog";

/** Where each appliance in the hero's drawing leads: its category, by the category's own name. */
export type KitchenItem = { slug: string; name: string; href: string };

export function kitchenItems(): KitchenItem[] {
  return listCategories().map((c) => ({ slug: c.slug, name: c.name, href: `/category/${c.slug}` }));
}
