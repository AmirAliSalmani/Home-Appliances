import type { ReactNode } from "react";
import { BreadcrumbNav, type CrumbItem } from "@/components/ui/BreadcrumbNav";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/icon-paths.generated";
import { preloadSiteFonts } from "@/lib/fonts";
import "./PageBand.css";

type Props = {
  crumbs: CrumbItem[];
  title: string;
  /** Short paragraphs under the title. Phones show only the first. */
  intro?: string[];
  /** An appliance icon, drawn switched on. */
  icon?: IconName;
  /** Extra row under the introduction, such as links to the other categories. */
  children?: ReactNode;
};

/** The dark band that opens every inner page: where you are, what this is, and (optionally) where else to go. */
export function PageBand({ crumbs, title, intro = [], icon, children }: Props) {
  preloadSiteFonts();
  return (
    <header className="ds ds-dark ds-listhead">
      <div className="ds-wrap ds-listhead__inner">
        <BreadcrumbNav items={crumbs} />
        <div className="ds-listhead__title">
          {icon && <Icon name={icon} on size={64} className="ds-listhead__icon" />}
          <h1>{title}</h1>
        </div>
        {intro.length > 0 && (
          <div className="ds-listhead__intro">
            {intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}
