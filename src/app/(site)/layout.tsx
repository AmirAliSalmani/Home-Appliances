import { SiteFooter } from "@/components/blocks/SiteFooter";
import { SiteHeaderConnected } from "@/components/blocks/SiteChrome";

/** Pages built on the new design system. Pages move here from `(legacy)` as they are rebuilt. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ds">
      <a href="#content" className="ds-skip">
        پرش به محتوا
      </a>
      <SiteHeaderConnected />
      <main id="content">{children}</main>
      <SiteFooter />
    </div>
  );
}
