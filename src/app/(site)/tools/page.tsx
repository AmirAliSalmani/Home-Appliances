import type { Metadata } from "next";
import Link from "next/link";
import { PageBand } from "@/components/blocks/PageBand";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/icon-paths.generated";

export const metadata: Metadata = {
  title: "ابزارهای خرید",
  description: "قبل از خرید اندازه بگیرید: جا شدن سینک و فر، تعداد ورق MDF و قدرت مکش هود، با توضیح هر عدد.",
  alternates: { canonical: "/tools" },
};

const TOOLS: { href: string; icon: IconName; title: string; text: string }[] = [
  { href: "/tools/fit", icon: "sink", title: "آیا جا می‌شود؟", text: "اندازه‌ی کابینت یا محل نصب را بنویسید تا ببینید سینک یا فر انتخابی‌تان جا می‌شود و چند میلی‌متر فضا می‌ماند." },
  { href: "/tools/mdf", icon: "mdf", title: "برآورد ورق MDF", text: "فهرست قطعه‌های کابینت را بنویسید تا تعداد ورق، چیدمان برش و میزان ضایعات را ببینید." },
  { href: "/tools/hood", icon: "hood", title: "کدام هود؟", text: "از اندازه‌ی آشپزخانه و نوع پخت‌وپز، قدرت مکش لازم را برآورد کنید و هودهای مناسب را ببینید." },
];

export default function ToolsPage() {
  return (
    <>
      <PageBand
        crumbs={[
          { name: "خانه", path: "/" },
          { name: "ابزارها", path: "/tools" },
        ]}
        title="ابزارهای خرید"
        intro={["سه ابزار کوچک که پیش از خرید جلوی اشتباه را می‌گیرند. همه بدون ثبت‌نام و با توضیح محاسبه کار می‌کنند."]}
      />
      <div className="ds-wrap ds-pagebody">
        <ul className="ds-toolindex">
          {TOOLS.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="ds-toolindex__card">
                <Icon name={t.icon} on size={48} />
                <h2>{t.title}</h2>
                <p>{t.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
