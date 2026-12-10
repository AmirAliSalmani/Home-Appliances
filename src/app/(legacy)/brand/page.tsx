import type { Metadata } from "next";
import { Logo, LogoMark } from "@/components/legacy/ui/Logo";
import { pairs, palette } from "@/lib/brand";
import { contrastRatio, grade } from "@/lib/color";
import { formatNumber } from "@/lib/persian";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "هویت برند",
  description: "راهنمای هویت بصری: لوگو، رنگ، حروف و حرکت.",
  robots: { index: false, follow: false },
};

const swatches: { key: keyof typeof palette; name: string; role: string }[] = [
  { key: "petrol900", name: "پترولی", role: "رنگ اصلی برند، سرفصل‌ها و بخش‌های تیره" },
  { key: "petrol800", name: "پترولی روشن", role: "زمینه‌ی هیرو" },
  { key: "copper600", name: "مسی", role: "دکمه‌ی اصلی و نشانه‌ی برند" },
  { key: "copper300", name: "مسی روشن", role: "تأکید روی زمینه‌ی تیره" },
  { key: "cream50", name: "کرم", role: "زمینه‌ی صفحه" },
  { key: "cream100", name: "کرم تیره", role: "بخش‌های جایگزین" },
  { key: "steel200", name: "فولادی", role: "زمینه‌ی تصویر محصول" },
  { key: "ink", name: "مرکب", role: "متن اصلی" },
];

export default function BrandPage() {
  return (
    <div className="wrap page brand-page">
      <h1>هویت برند</h1>
      <p className="lead">
        نام «{site.name}» فعلاً نام کاری است و با نام واقعی فروشگاه عوض می‌شود (در <bdi dir="ltr">src/lib/site.ts</bdi>). ایده‌ی برند:
        آشپزخانه‌ای که با مقیاس کشیده شده؛ چون مشتری پیش از خرید اندازه می‌گیرد.
      </p>

      <section aria-labelledby="b-logo" className="brand-sec">
        <header className="section__head"><h2 id="b-logo">لوگو</h2></header>
        <div className="brand-logos">
          <div className="brand-tile"><Logo name={site.name} sub={site.logoSub} /></div>
          <div className="brand-tile brand-tile--dark"><Logo name={site.name} sub={site.logoSub} tone="light" /></div>
          <div className="brand-tile"><LogoMark className="logo__mark--xl" /></div>
        </div>
        <p className="hint">
          نشانه یک کابینت دو در است با خط اندازه در زیرش. در صفحه خط اندازه کشیده می‌شود و با رفتن موس روی لوگو درها کمی باز می‌شوند.
        </p>
      </section>

      <section aria-labelledby="b-color" className="brand-sec">
        <header className="section__head"><h2 id="b-color">رنگ‌ها</h2></header>
        <ul className="swatches">
          {swatches.map((sw) => (
            <li key={sw.key}>
              <span className="swatch" style={{ background: palette[sw.key] }} />
              <strong>{sw.name}</strong>
              <code dir="ltr">{palette[sw.key]}</code>
              <span className="hint">{sw.role}</span>
            </li>
          ))}
        </ul>
        <h3>خوانایی (کنتراست)</h3>
        <p className="hint">هر ترکیب متن و زمینه‌ای که در سایت به‌کار رفته، در تست خودکار به حداقل ۴٫۵ به ۱ (استاندارد AA) می‌رسد.</p>
        <table className="specs">
          <tbody>
            {pairs.map((p) => {
              const r = contrastRatio(palette[p.fg], palette[p.bg]);
              return (
                <tr key={p.name}>
                  <th scope="row">{p.name}</th>
                  <td>
                    <span className="pair" style={{ color: palette[p.fg], background: palette[p.bg] }}>نمونه متن</span>
                  </td>
                  <td dir="ltr">{r.toFixed(1)} : 1 · {grade(r)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="b-type" className="brand-sec">
        <header className="section__head"><h2 id="b-type">حروف</h2></header>
        <p className="brand-type__display">لالهزار برای عنوان‌ها و نام برند</p>
        <p className="brand-type__body">
          وزیرمتن برای همه‌ی متن‌ها، قیمت‌ها و جدول‌ها. هر دو فونت آزاد (OFL) و روی همین سایت میزبانی شده‌اند؛ هیچ درخواستی به سرویس بیرونی
          نمی‌رود. قیمت نمونه: {formatNumber(14500000)} تومان.
        </p>
      </section>

      <section aria-labelledby="b-motion" className="brand-sec">
        <header className="section__head"><h2 id="b-motion">حرکت</h2></header>
        <ul className="brand-list">
          <li><strong>کشیده شدن:</strong> خط‌ها مثل نقشه کشیده می‌شوند (لوگو، نقشه‌ی هیرو).</li>
          <li><strong>بالا آمدن:</strong> بخش‌ها هنگام اسکرول آرام بالا می‌آیند.</li>
          <li><strong>باز شدن در:</strong> لوگو و دکمه‌ها به موس پاسخ می‌دهند.</li>
          <li>فقط transform و opacity، یک‌بار اجرا، بدون حلقه. اگر کاربر «کاهش حرکت» را روشن کرده باشد، همه چیز ثابت و کامل دیده می‌شود.</li>
        </ul>
      </section>
    </div>
  );
}
