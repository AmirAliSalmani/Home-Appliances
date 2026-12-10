import Link from "next/link";
import { formatNumber } from "@/lib/persian";
import { listCategories } from "@/lib/catalog";
import { site } from "@/lib/site";
import "./ShopStory.css";

/**
 * The shop's own words, with only facts we can stand behind. TODO(client): replace the paragraph with the owner's
 * story and the frame with a real photograph of the shop (phase R5.5 needs their material).
 */
export function ShopStory() {
  return (
    <section className="ds-section ds-story" aria-labelledby="home-story">
      <div className="ds-wrap ds-story__grid">
        <div className="ds-story__text">
          <h2 id="home-story" className="ds-section__title">
            بیست سال پشت همین پیشخوان
          </h2>
          <p>
            بیش از {formatNumber(site.yearsInBusiness)} سال است که سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF می‌فروشیم. حالا همان تجربه را ساده‌تر در اختیار شما می‌گذاریم: ابعاد دقیق، مشاوره‌ی کارشناس و ارسال به سراسر کشور.
          </p>
          <dl className="ds-story__facts">
            <div>
              <dt>سال سابقه</dt>
              <dd>{formatNumber(site.yearsInBusiness)}</dd>
            </div>
            <div>
              <dt>گروه کالا</dt>
              <dd>{formatNumber(listCategories().length)}</dd>
            </div>
            <div>
              <dt>ارسال</dt>
              <dd>سراسر کشور</dd>
            </div>
          </dl>
          <Link href="/contact">نشانی و تماس</Link>
        </div>
        <div className="ds-story__photo" role="img" aria-label="جای عکس فروشگاه (نمونه)">
          <span>عکس فروشگاه (نمونه)</span>
        </div>
      </div>
    </section>
  );
}
