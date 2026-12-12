import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Product } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";

/** Above this, a product is a freight job: it needs two people and a vehicle with a lift or ramp. */
export const HEAVY_KG = 25;

/** Delivery, installation and warranty in three short answers, with the heavy-item note when it applies. */
export function DeliveryBlock({ product: p }: { product: Product }) {
  const heavy = (p.weightKg ?? 0) >= HEAVY_KG;
  const install =
    p.installation === "required" ? "نصب تخصصی لازم است. تیم فروشگاه می‌تواند هماهنگ کند." : p.installation === "recommended" ? "نصب توسط متخصص توصیه می‌شود. می‌توانید از فروشگاه بپرسید." : "برای نصب به متخصص نیاز ندارید.";
  return (
    <section className="ds-delivery" aria-labelledby="pdp-delivery">
      <h2 id="pdp-delivery" className="ds-delivery__title">
        ارسال، نصب و گارانتی
      </h2>
      <ul className="ds-delivery__list">
        <li>
          <Icon name="delivery" size={32} />
          <div>
            <strong>ارسال به سراسر کشور</strong>
            <p>
              هزینه و زمان ارسال را هنگام ثبت درخواست اعلام می‌کنیم. <Link href="/policies/shipping" prefetch={false}>جزئیات ارسال</Link>
            </p>
          </div>
        </li>
        <li>
          <Icon name="install" size={32} />
          <div>
            <strong>نصب</strong>
            <p>{install}</p>
          </div>
        </li>
        <li>
          <Icon name="warranty" size={32} />
          <div>
            <strong>{p.warrantyMonths ? `${formatNumber(p.warrantyMonths)} ماه گارانتی` : "گارانتی"}</strong>
            <p>
              <Link href="/policies/warranty" prefetch={false}>شرایط گارانتی</Link> و <Link href="/policies/returns" prefetch={false}>انصراف و بازگشت</Link>
            </p>
          </div>
        </li>
        {heavy && (
          <li>
            <Icon name="weight" size={32} />
            <div>
              <strong>کالای سنگین، {formatNumber(p.weightKg ?? 0)} کیلوگرم</strong>
              <p>با باربری و دو نفر حمل می‌شود. هزینه‌ی حمل جداگانه اعلام می‌شود و تحویل در طبقات بالا نیاز به هماهنگی دارد.</p>
            </div>
          </li>
        )}
      </ul>
    </section>
  );
}
