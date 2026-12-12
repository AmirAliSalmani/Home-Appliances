"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { iconPaths, type IconName } from "@/components/ui/icon-paths.generated";
import "./IconGallery.css";

const names = Object.keys(iconPaths) as IconName[];

/** Click an icon to switch it on. Used on the /design page only. */
export function IconGallery({ surface }: { surface: "light" | "dark" }) {
  const [on, setOn] = useState<Set<IconName>>(new Set());
  const toggle = (name: IconName) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <ul className={`ds-icon-gallery ${surface === "dark" ? "ds-dark" : ""}`}>
      {names.map((name) => (
        <li key={name}>
          <button type="button" aria-pressed={on.has(name)} onClick={() => toggle(name)}>
            <Icon name={name} on={on.has(name)} size={32} />
            <span>{iconPaths[name].label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
