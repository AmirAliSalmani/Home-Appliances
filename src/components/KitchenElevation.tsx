import Link from "next/link";

/**
 * Line drawing of a kitchen wall with dimension marks. It draws itself once on load
 * (CSS only, disabled for reduced motion) and each major element is a link to its category.
 * `pathLength="1"` on every drawn shape lets one CSS rule animate them all.
 */
function Hot({ href, label, labelX, labelY, children, box }: {
  href: string;
  label: string;
  labelX: number;
  labelY: number;
  box: [number, number, number, number];
  children: React.ReactNode;
}) {
  const [x, y, w, h] = box;
  return (
    <g className="hot">
      {children}
      <Link href={href} aria-label={label}>
        <rect x={x} y={y} width={w} height={h} fill="transparent" stroke="none" />
      </Link>
      <text x={labelX} y={labelY} textAnchor="middle" className="hot__label" aria-hidden="true">
        {label}
      </text>
    </g>
  );
}

export function KitchenElevation() {
  let i = 0;
  const d = () => ({ className: "d", pathLength: 1, style: { "--i": i++ } as React.CSSProperties });

  return (
    <svg viewBox="0 0 520 376" className="elevation" role="group" aria-label="نقشه‌ی یک آشپزخانه؛ روی هر بخش بزنید تا محصولات آن را ببینید">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <Hot href="/category/mdf" label="ورق MDF" labelX={170} labelY={32} box={[40, 40, 260, 100]}>
          <rect x="40" y="40" width="130" height="100" {...d()} />
          <rect x="170" y="40" width="130" height="100" {...d()} />
          <line x1="105" y1="40" x2="105" y2="140" opacity="0.5" {...d()} />
          <line x1="235" y1="40" x2="235" y2="140" opacity="0.5" {...d()} />
        </Hot>

        <Hot href="/category/hoods" label="هود" labelX={385} labelY={12} box={[320, 14, 130, 60]}>
          <path d="M330 40h110l-16 30h-78z" {...d()} />
          <path d="M368 40V20h34v20" {...d()} />
        </Hot>

        <line x1="30" y1="210" x2="470" y2="210" {...d()} />
        <rect x="30" y="210" width="440" height="14" {...d()} />

        <Hot href="/category/sinks" label="سینک و شیر" labelX={95} labelY={158} box={[60, 164, 72, 48]}>
          <rect x="64" y="200" width="62" height="10" {...d()} />
          <path d="M110 200v-26a8 8 0 0 1 8-8h14" stroke="var(--copper-300)" strokeWidth="2.4" {...d()} />
        </Hot>

        <Hot href="/category/cooktops" label="اجاق" labelX={375} labelY={188} box={[324, 190, 100, 22]}>
          <rect x="328" y="203" width="94" height="7" {...d()} />
          <line x1="350" y1="199" x2="358" y2="199" stroke="var(--copper-300)" strokeWidth="2.4" {...d()} />
          <line x1="392" y1="199" x2="400" y2="199" stroke="var(--copper-300)" strokeWidth="2.4" {...d()} />
        </Hot>

        <Hot href="/category/ovens" label="فر توکار" labelX={315} labelY={246} box={[260, 224, 110, 110]}>
          <rect x="260" y="224" width="110" height="110" {...d()} />
          <rect x="276" y="250" width="78" height="62" {...d()} />
          <line x1="276" y1="238" x2="354" y2="238" {...d()} />
        </Hot>

        <Hot href="/category/hardware" label="یراق‌آلات" labelX={150} labelY={284} box={[40, 224, 220, 110]}>
          <rect x="40" y="224" width="110" height="110" {...d()} />
          <rect x="150" y="224" width="110" height="110" {...d()} />
          <line x1="95" y1="224" x2="95" y2="334" opacity="0.5" {...d()} />
          <line x1="205" y1="224" x2="205" y2="334" opacity="0.5" {...d()} />
          <circle cx="88" cy="262" r="2.4" stroke="var(--copper-300)" {...d()} />
          <circle cx="102" cy="262" r="2.4" stroke="var(--copper-300)" {...d()} />
          <circle cx="198" cy="262" r="2.4" stroke="var(--copper-300)" {...d()} />
          <circle cx="212" cy="262" r="2.4" stroke="var(--copper-300)" {...d()} />
        </Hot>

        <rect x="370" y="224" width="90" height="110" {...d()} />
        <line x1="415" y1="224" x2="415" y2="334" opacity="0.5" {...d()} />
        <line x1="40" y1="344" x2="460" y2="344" {...d()} />
      </g>

      {/* dimension lines */}
      <g stroke="var(--dim, var(--accent))" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <line x1="22" y1="40" x2="22" y2="344" {...d()} />
        <line x1="16" y1="40" x2="28" y2="40" {...d()} />
        <line x1="16" y1="344" x2="28" y2="344" {...d()} />
        <line x1="40" y1="358" x2="460" y2="358" {...d()} />
        <line x1="40" y1="352" x2="40" y2="364" {...d()} />
        <line x1="460" y1="352" x2="460" y2="364" {...d()} />
      </g>
    </svg>
  );
}
