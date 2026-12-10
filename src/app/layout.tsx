import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ShopProvider } from "@/components/shop/ShopProvider";
import { storeJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: `${site.tagline}. بیش از ${site.yearsInBusiness} سال تجربه. قیمت، ابعاد و موجودی کالا را ببینید و برای مشاوره تماس بگیرید.`,
  applicationName: site.name,
  // A demo catalog must never be indexed.
  robots: site.demoMode ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { type: "website", locale: "fa_IR", siteName: site.name },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fcfaf6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preload" href="/fonts/Vazirmatn-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Lalezar-Arabic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#content" className="skip">
          پرش به محتوا
        </a>
        <ShopProvider>
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </ShopProvider>
        <JsonLd data={storeJsonLd()} />
      </body>
    </html>
  );
}
