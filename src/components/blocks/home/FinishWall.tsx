import Link from "next/link";
import { SheenWall } from "@/components/features/home/SheenWall";
import { finishes } from "@/components/features/hero/finishes";
import { ButtonLink } from "@/components/ui/Button";
import { formatNumber } from "@/lib/persian";
import "./FinishWall.css";

/**
 * A dark wall of tall MDF sheets. Each sheet is a link into the MDF category (a colour filter arrives with the
 * product pages in R7). Colours are flat placeholders until real sheet photography exists.
 */
export function FinishWall() {
  return (
    <section className="ds ds-dark ds-finishwall" aria-labelledby="home-finish">
      <div className="ds-wrap">
        <div className="ds-finishwall__head">
          <h2 id="home-finish" className="ds-section__title">
            ورق MDF در {formatNumber(finishes.length)} رنگ
          </h2>
          <p>رنگ کابینت را از روی نمونه‌ی واقعی انتخاب کنید. همه‌ی ورق‌ها موجود و آماده‌ی برش و ارسال‌اند.</p>
          <ButtonLink href="/category/mdf" variant="secondary">
            مشاهده ورق‌ها
          </ButtonLink>
        </div>
        <SheenWall className="ds-sheets">
          <ul className="ds-sheets__row">
            {finishes.map((f) => (
              <li key={f.slug}>
                <Link href="/category/mdf" className="ds-sheet" style={{ ["--sheet" as string]: f.color }}>
                  <span className="ds-sheet__name">{f.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </SheenWall>
      </div>
    </section>
  );
}
