import type { Metadata } from "next";
import { HomeHero } from "@/components/blocks/HomeHero";

export const metadata: Metadata = {
  title: "پیش‌نمایش هیرو (داخلی)",
  robots: { index: false, follow: false },
};

/** Internal preview of the home hero. The real home page switches to it in phase R5. */
export default function HeroPreviewPage() {
  return <HomeHero />;
}
