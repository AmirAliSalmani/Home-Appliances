import { HomeHero } from "@/components/blocks/HomeHero";
import { CategoryShowcase } from "@/components/blocks/home/CategoryShowcase";
import { FinishWall } from "@/components/blocks/home/FinishWall";
import { HomeFaq } from "@/components/blocks/home/HomeFaq";
import { InStockRow } from "@/components/blocks/home/InStockRow";
import { MeasureBlock } from "@/components/blocks/home/MeasureBlock";
import { OrderSteps } from "@/components/blocks/home/OrderSteps";
import { ShopStory } from "@/components/blocks/home/ShopStory";
import { VisitBlock } from "@/components/blocks/home/VisitBlock";

/**
 * Home. Only the hero is loud; everything below it is calm and still, with the small living details (tiles, sheets) answering touch.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CategoryShowcase />
      <MeasureBlock />
      <InStockRow />
      <FinishWall />
      <ShopStory />
      <OrderSteps />
      <HomeFaq />
      <VisitBlock />
    </>
  );
}
