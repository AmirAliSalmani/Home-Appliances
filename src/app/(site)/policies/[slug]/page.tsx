import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageBand } from "@/components/blocks/PageBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPolicy, policies } from "@/lib/policies";
import { breadcrumbJsonLd } from "@/lib/seo";
import "@/components/blocks/content/content.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const policy = getPolicy((await params).slug);
  if (!policy) return {};
  return { title: policy.title, description: policy.summary, alternates: { canonical: `/policies/${policy.slug}` } };
}

export default async function PolicyPage({ params }: Props) {
  const policy = getPolicy((await params).slug);
  if (!policy) notFound();
  const crumbs = [
    { name: "خانه", path: "/" },
    { name: policy.title, path: `/policies/${policy.slug}` },
  ];
  return (
    <>
      <PageBand crumbs={crumbs} title={policy.title} intro={[policy.summary]} />
      <div className="ds-wrap ds-pagebody ds-article">
        <div className="ds-prose">
          {policy.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <nav className="ds-article__aside" aria-label="صفحات راهنما">
          <h2>راهنمای خرید</h2>
          <ul>
            {policies.map((p) => (
              <li key={p.slug}>
                <Link href={`/policies/${p.slug}`} aria-current={p.slug === policy.slug ? "page" : undefined}>
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/guides">راهنمای انتخاب کالا</Link>
            </li>
            <li>
              <Link href="/contact">تماس با ما</Link>
            </li>
          </ul>
        </nav>
      </div>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
