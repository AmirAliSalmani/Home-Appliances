import { Footer } from "@/components/legacy/blocks/Footer";
import { Header } from "@/components/legacy/blocks/Header";

/**
 * Pages that still use the previous design. Each one moves to the `(site)` group when it is rebuilt
 * (phases R6 onward); this layout and `components/legacy` are then deleted.
 */
export default function LegacyLayout({ children }: { children: React.ReactNode }) {
  // No font preloads here on purpose: the router would apply them to every page that links to these ones.
  return (
    <>
      <a href="#content" className="skip">
        پرش به محتوا
      </a>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
