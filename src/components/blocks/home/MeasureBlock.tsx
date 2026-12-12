import { MiniFit, type FitOption } from "@/components/features/home/MiniFit";
import { FIT_CATEGORIES } from "@/lib/fit";
import { queryProducts } from "@/lib/catalog";
import "./MeasureBlock.css";

/** "Measure before you buy": the shop's most useful tool, shown on the home page in miniature. */
export function MeasureBlock() {
  const options: FitOption[] = Object.keys(FIT_CATEGORIES)
    .flatMap((slug) => queryProducts({ categorySlug: slug }))
    .filter((p) => p.dimensions)
    .map((p) => ({ slug: p.slug, name: p.name, widthCm: p.dimensions!.widthCm, depthCm: p.dimensions!.depthCm, heightCm: p.dimensions!.heightCm }));

  return (
    <section className="ds-section ds-measure" aria-labelledby="home-measure">
      <div className="ds-wrap ds-measure__grid">
        <div>
          <h2 id="home-measure" className="ds-section__title">
            اول اندازه بگیرید، بعد بخرید
          </h2>
          <p className="ds-measure__lead">سینک و فر بزرگ‌تر از کابینت، رایج‌ترین دلیل برگشتن کالاست. عرض کابینت‌تان را وارد کنید و همین‌جا ببینید جا می‌شود یا نه.</p>
        </div>
        <MiniFit options={options} />
      </div>
    </section>
  );
}
