import { useId } from "react";
import type { Product } from "@/lib/catalog";

/**
 * Drawn stand-in for a product photo, used until real photography exists.
 * It is derived from the product's name and category only, and is always labelled as a sample
 * by the caller. It must never be presented as a photo of the real item.
 */

type Tone = { body: string; shade: string; edge: string; bodyFill?: string; shadeFill?: string };

function toneFor(name: string): Tone {
  if (name.includes("مشکی")) return { body: "#3a4246", shade: "#2a3135", edge: "#12181b" };
  if (name.includes("سفید")) return { body: "#ffffff", shade: "#e7eaeb", edge: "#8d979c" };
  if (name.includes("طوسی")) return { body: "#a3adb2", shade: "#859096", edge: "#4a565c" };
  if (name.includes("گرانیت")) return { body: "#444c50", shade: "#31383b", edge: "#171c1f" };
  // Brushed stainless steel
  return { body: "#d3dade", shade: "#b4bec4", edge: "#5d6b72" };
}

const stroke = (t: Tone) => ({ stroke: t.edge, strokeWidth: 1.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

function Sink({ p, t }: { p: Product; t: Tone }) {
  const double = p.name.includes("دولگن");
  const under = p.name.includes("زیرکار");
  return (
    <g {...stroke(t)}>
      <rect x="60" y="90" width="280" height="140" rx="10" fill={t.bodyFill ?? t.body} />
      <rect x="70" y="100" width="260" height="120" rx="8" fill={under ? t.shade : "none"} opacity={under ? 0.4 : 1} />
      {double ? (
        <>
          <rect x="80" y="112" width="115" height="96" rx="8" fill={t.shadeFill ?? t.shade} />
          <rect x="205" y="112" width="115" height="96" rx="8" fill={t.shadeFill ?? t.shade} />
          <path d="M215 126h95M215 138h95M215 150h95" opacity="0.35" />
        </>
      ) : (
        <rect x="80" y="112" width="240" height="96" rx="8" fill={t.shadeFill ?? t.shade} />
      )}
      <circle cx={double ? 137 : 200} cy="160" r="6" fill={t.bodyFill ?? t.body} />
      <circle cx="200" cy="96" r="3" fill={t.edge} stroke="none" />
    </g>
  );
}

function Hood({ p, t }: { p: Product; t: Tone }) {
  if (p.name.includes("تخت")) {
    return (
      <g {...stroke(t)}>
        <rect x="50" y="130" width="300" height="46" rx="6" fill={t.bodyFill ?? t.body} />
        <rect x="64" y="176" width="272" height="14" rx="3" fill={t.shadeFill ?? t.shade} />
        <path d="M90 158h60M170 158h60" opacity="0.5" />
        <circle cx="305" cy="153" r="5" fill={t.shadeFill ?? t.shade} />
      </g>
    );
  }
  if (p.name.includes("مورب")) {
    return (
      <g {...stroke(t)}>
        <path d="M150 40h100v50l70 120H80l70-120z" fill={t.bodyFill ?? t.body} />
        <path d="M150 90h100" opacity="0.5" />
        <path d="M98 190h204" />
        <circle cx="145" cy="168" r="4" fill={t.shadeFill ?? t.shade} />
        <circle cx="200" cy="168" r="4" fill={t.shadeFill ?? t.shade} />
        <circle cx="255" cy="168" r="4" fill={t.shadeFill ?? t.shade} />
      </g>
    );
  }
  return (
    <g {...stroke(t)}>
      <rect x="170" y="30" width="60" height="70" fill={t.bodyFill ?? t.body} />
      <path d="M170 100l-70 80h200l-70-80z" fill={t.shadeFill ?? t.shade} />
      <path d="M110 170h180" opacity="0.5" />
      <circle cx="160" cy="188" r="4" fill={t.bodyFill ?? t.body} />
      <circle cx="200" cy="188" r="4" fill={t.bodyFill ?? t.body} />
      <circle cx="240" cy="188" r="4" fill={t.bodyFill ?? t.body} />
    </g>
  );
}

function Oven({ t }: { t: Tone }) {
  return (
    <g {...stroke(t)}>
      <rect x="85" y="50" width="230" height="190" rx="8" fill={t.bodyFill ?? t.body} />
      <rect x="85" y="50" width="230" height="40" rx="8" fill={t.shadeFill ?? t.shade} />
      <circle cx="120" cy="70" r="9" fill={t.bodyFill ?? t.body} />
      <circle cx="160" cy="70" r="9" fill={t.bodyFill ?? t.body} />
      <rect x="260" y="62" width="40" height="16" rx="3" fill={t.bodyFill ?? t.body} />
      <rect x="105" y="108" width="190" height="108" rx="6" fill="#262b2d" />
      <path d="M115 120l60 0M115 130l30 0" stroke="#7f8a8f" opacity="0.8" />
      <rect x="120" y="224" width="160" height="8" rx="4" fill={t.edge} stroke="none" />
    </g>
  );
}

function Cooktop({ p, t }: { p: Product; t: Tone }) {
  const five = p.name.includes("پنج");
  return (
    <g {...stroke(t)}>
      <rect x="40" y="70" width="320" height="170" rx="12" fill={p.name.includes("شیشه") ? "#2e3436" : t.body} />
      <g fill="none" stroke={p.name.includes("شیشه") ? "#9aa5aa" : t.edge}>
        {five ? (
          <>
            <circle cx="105" cy="125" r="26" /><circle cx="105" cy="125" r="11" />
            <circle cx="295" cy="125" r="26" /><circle cx="295" cy="125" r="11" />
            <circle cx="105" cy="195" r="20" /><circle cx="295" cy="195" r="20" />
            <circle cx="200" cy="160" r="30" /><circle cx="200" cy="160" r="13" />
          </>
        ) : (
          <>
            <circle cx="115" cy="125" r="28" /><circle cx="115" cy="125" r="12" />
            <circle cx="285" cy="125" r="28" /><circle cx="285" cy="125" r="12" />
            <circle cx="115" cy="195" r="22" /><circle cx="285" cy="195" r="22" />
          </>
        )}
      </g>
    </g>
  );
}

function Faucet({ p, t }: { p: Product; t: Tone }) {
  const pull = p.name.includes("فنردار");
  return (
    <g {...stroke(t)} fill="none">
      <path d="M150 240v-120a50 50 0 0 1 50-50h60" strokeWidth="14" stroke={t.edge} />
      <path d="M150 240v-120a50 50 0 0 1 50-50h60" strokeWidth="9" stroke={t.body} />
      <path d={pull ? "M260 70v30M254 100h12" : "M260 70v26"} strokeWidth="10" stroke={t.edge} />
      <rect x="120" y="236" width="60" height="14" rx="4" fill={t.bodyFill ?? t.body} />
      <path d="M180 190h28" strokeWidth="8" stroke={t.edge} />
    </g>
  );
}

function Hardware({ p, t }: { p: Product; t: Tone }) {
  if (p.name.includes("ریل")) {
    return (
      <g {...stroke(t)}>
        <rect x="50" y="110" width="300" height="22" rx="4" fill={t.bodyFill ?? t.body} />
        <rect x="50" y="150" width="300" height="22" rx="4" fill={t.shadeFill ?? t.shade} />
        <path d="M70 121h260M70 161h260" opacity="0.45" />
        <circle cx="75" cy="121" r="3" fill={t.edge} />
        <circle cx="325" cy="161" r="3" fill={t.edge} />
      </g>
    );
  }
  return (
    <g {...stroke(t)}>
      <circle cx="150" cy="150" r="50" fill={t.bodyFill ?? t.body} />
      <circle cx="150" cy="150" r="30" fill={t.shadeFill ?? t.shade} />
      <rect x="195" y="130" width="130" height="40" rx="6" fill={t.bodyFill ?? t.body} />
      <path d="M195 150h-20" />
      <circle cx="300" cy="150" r="5" fill={t.edge} />
    </g>
  );
}

function Sheet({ p, t }: { p: Product; t: Tone }) {
  return (
    <g {...stroke(t)}>
      <path d="M60 190l140 54 140-54-140-54z" fill={t.shadeFill ?? t.shade} />
      <path d="M60 172l140 54 140-54-140-54z" fill={t.bodyFill ?? t.body} />
      <path d="M60 172v18M340 172v18M200 226v18" />
      <path d="M100 160l80-30" stroke={p.name.includes("های‌گلاس") ? "#ffffff" : "transparent"} opacity="0.8" />
    </g>
  );
}

export function ProductIllustration({ product }: { product: Product }) {
  const gid = useId().replace(/:/g, "");
  const base = toneFor(product.name);
  const t: Tone = { ...base, bodyFill: `url(#${gid}b)`, shadeFill: `url(#${gid}s)` };
  const art = (() => {
    switch (product.categorySlug) {
      case "sinks": return <Sink p={product} t={t} />;
      case "hoods": return <Hood p={product} t={t} />;
      case "ovens": return <Oven t={t} />;
      case "cooktops": return <Cooktop p={product} t={t} />;
      case "faucets": return <Faucet p={product} t={t} />;
      case "hardware": return <Hardware p={product} t={t} />;
      case "mdf": return <Sheet p={product} t={t} />;
      default: return null;
    }
  })();
  return (
    <svg viewBox="0 0 400 300" className="ds-visual__illustration" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${gid}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.45" stopColor={t.body} />
          <stop offset="1" stopColor={t.shade} />
        </linearGradient>
        <linearGradient id={`${gid}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.shade} />
          <stop offset="1" stopColor={t.body} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="268" rx="130" ry="9" fill="#11181c" opacity="0.1" />
      {art}
    </svg>
  );
}
