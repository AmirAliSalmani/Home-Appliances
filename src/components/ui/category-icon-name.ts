import type { IconName } from "./icon-paths.generated";

const ICON: Record<string, IconName> = {
  sinks: "sink",
  hoods: "hood",
  ovens: "oven",
  cooktops: "cooktop",
  faucets: "faucet",
  hardware: "hardware",
  mdf: "mdf",
};

/** The appliance icon for a category slug. */
export function categoryIconName(slug: string): IconName {
  return ICON[slug] ?? "sink";
}
