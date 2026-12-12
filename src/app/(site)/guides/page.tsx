import type { Metadata } from "next";
import Link from "next/link";
import { PageBand } from "@/components/blocks/PageBand";
import { guides } from "@/lib/guides";
import "@/components/blocks/content/content.css";

export const metadata: Metadata = {
  title: "راهنمای انتخاب کالا",
  description: "راهنمای انتخاب سینک، هود، فر، ورق MDF، شیر آشپزخانه و یراق‌آلات کابینت، به زبان ساده و با پیوند به ابزارهای اندازه‌گیری.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageBand
        crumbs={[
          { name: "خانه", path: "/" },
          { name: "راهنمای انتخاب", path: "/guides" },
        ]}
        title="راهنمای انتخاب کالا"
        intro={["پیش از خرید بخوانید: هر راهنما چند تصمیم مهم را روشن می‌کند و به محصول و ابزار مناسب می‌رسد."]}
      />
      <div className="ds-wrap ds-pagebody">
        <ul className="ds-guidelist">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="ds-guidelist__card">
                <h2>{g.title}</h2>
                <p>{g.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
