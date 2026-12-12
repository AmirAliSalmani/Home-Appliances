import type { Metadata } from "next";
import { IconGallery } from "@/components/features/design/IconGallery";
import { KnobMark } from "@/components/ui/KnobMark";
import { contrastRatio, forbiddenPairResults, requiredPairResults } from "@/lib/contrast";
import { resolveColor, tokens } from "@/lib/tokens";
import "./design.css";

export const metadata: Metadata = {
  title: "طراحی (داخلی)",
  robots: { index: false, follow: false },
};

const isLight = (hex: string) => contrastRatio(hex, "#14181b") > contrastRatio(hex, "#ffffff");
const fa = new Intl.NumberFormat("fa-IR");

export default function DesignPage() {
  const ramps = Object.entries(tokens.color).filter(([, v]) => typeof v === "object") as [string, Record<string, string>][];
  const required = requiredPairResults();
  const forbidden = forbiddenPairResults();

  return (
    <div className="ds ds-design">
      <div className="ds-wrap">
        <header className="ds-design__head">
          <h1>سیستم طراحی</h1>
          <p className="ds-ltr" dir="ltr" lang="en">
            Internal reference. Every value on this page is read from docs/design-system/tokens.json, so it cannot drift from the code. Not indexed.
          </p>
        </header>

        <section aria-labelledby="d-color">
          <h2 id="d-color">رنگ</h2>
          {ramps.map(([family, steps]) => (
            <div key={family} className="ds-design__ramp" role="group" aria-label={family}>
              <h3 className="ds-ltr">{family}</h3>
              <ul>
                {Object.entries(steps).map(([step, hex]) => (
                  <li key={step} style={{ background: hex, color: isLight(hex) ? "#14181b" : "#ffffff" }}>
                    <b className="ds-ltr">{family}.{step}</b>
                    <code className="ds-ltr">{hex}</code>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="d-contrast">
          <h2 id="d-contrast">کنتراست</h2>
          <p>همه‌ی ترکیب‌های مجاز باید حداقل مقدار خود را داشته باشند. ترکیب‌های ممنوع برای همین فهرست شده‌اند که کسی از آن‌ها استفاده نکند.</p>
          <div className="ds-design__scroll" role="region" aria-label="جدول کنتراست" tabIndex={0}>
            <table>
              <caption className="ds-visually-hidden">ترکیب‌های رنگ مجاز</caption>
              <thead>
                <tr><th scope="col">کاربرد</th><th scope="col">ترکیب</th><th scope="col">نسبت</th><th scope="col">حداقل</th><th scope="col">نتیجه</th></tr>
              </thead>
              <tbody>
                {required.map((r) => (
                  <tr key={r.name}>
                    <td>{r.name}</td>
                    <td className="ds-ltr">{r.fg} / {r.bg}</td>
                    <td className="ds-num">{r.ratio.toFixed(2)}</td>
                    <td className="ds-num">{r.min}</td>
                    <td className={r.pass ? "ds-design__pass" : "ds-design__fail"}>{r.pass ? "قبول" : "رد"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>ممنوع</h3>
          <ul className="ds-design__forbidden">
            {forbidden.map((r) => (
              <li key={r.name}>
                <span>{r.name}</span> <span className="ds-ltr ds-num">{r.ratio.toFixed(2)} : 1</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="d-type">
          <h2 id="d-type">حروف‌چینی</h2>
          {Object.entries(tokens.type.scale).map(([name, s]) => (
            <div key={name} className="ds-design__type">
              <code className="ds-ltr">{name} · {s.family} · {s.weight}</code>
              <p
                style={{
                  fontFamily: s.family === "display" ? "var(--ds-font-display)" : "var(--ds-font-text)",
                  fontSize: `var(--ds-text-${name}-size)`,
                  lineHeight: `var(--ds-text-${name}-line)`,
                  fontWeight: `var(--ds-text-${name}-weight)`,
                  fontVariantNumeric: "numeric" in s ? "tabular-nums" : undefined,
                }}
              >
                {name === "price" ? `${fa.format(14500000)} تومان` : "آشپزخانه‌ای که هر روز کار می‌کند"}
              </p>
            </div>
          ))}
        </section>

        <section aria-labelledby="d-shape">
          <h2 id="d-shape">فاصله، شعاع و عمق</h2>
          <ul className="ds-design__space">
            {Object.entries(tokens.space).map(([k, v]) => (
              <li key={k}>
                <code className="ds-ltr">space-{k}</code>
                <i style={{ inlineSize: `var(--ds-space-${k})` }} />
                <span className="ds-ltr ds-num">{v}</span>
              </li>
            ))}
          </ul>
          <ul className="ds-design__radius">
            {Object.keys(tokens.radius).map((k) => (
              <li key={k}>
                <i style={{ borderRadius: `var(--ds-radius-${k})` }} />
                <code className="ds-ltr">radius-{k}</code>
              </li>
            ))}
          </ul>
          <ul className="ds-design__elevation">
            {Object.keys(tokens.elevation).filter((k) => k !== "none").map((k) => (
              <li key={k} style={{ boxShadow: `var(--ds-elevation-${k})`, background: k === "glow-on" ? "var(--ds-surface-inverse)" : "var(--ds-surface-raised)", color: k === "glow-on" ? "var(--ds-text-on-inverse)" : undefined }}>
                <code className="ds-ltr">{k}</code>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="d-brand">
          <h2 id="d-brand">نشان</h2>
          <div className="ds-design__row">
            <KnobMark on={false} size={64} label="دکمه‌ی خاموش" />
            <KnobMark on size={64} label="دکمه‌ی روشن" />
            <KnobMark on size={32} label="نسخه‌ی ۳۲ پیکسل" />
            <KnobMark on size={16} label="نسخه‌ی ۱۶ پیکسل" />
          </div>
        </section>

        <section aria-labelledby="d-icons">
          <h2 id="d-icons">آیکن‌ها</h2>
          <p>روی هر آیکن بزنید تا روشن شود. روی زمینه‌ی روشن فیروزه‌ای تیره و روی گرافیت فیروزه‌ای روشن استفاده می‌شود.</p>
          <IconGallery surface="light" />
          <div className="ds-dark ds-design__dark">
            <IconGallery surface="dark" />
          </div>
        </section>

        <section aria-labelledby="d-motion">
          <h2 id="d-motion">حرکت</h2>
          <ul className="ds-design__motion">
            {Object.entries(tokens.motion.duration).map(([k, v]) => (
              <li key={k}><code className="ds-ltr">dur-{k}</code> <span className="ds-ltr ds-num">{v}</span></li>
            ))}
          </ul>
          <p className="ds-ltr" dir="ltr" lang="en">Roles resolve to: on.light = {resolveColor(tokens.semantic["on.light"])}, on.dark = {resolveColor(tokens.semantic["on.dark"])}.</p>
        </section>
      </div>
    </div>
  );
}
