/**
 * Decorative line drawing of a kitchen wall elevation with dimension marks.
 * Echoes the product-page dimension diagrams so the whole site speaks "measured, specific".
 */
export function KitchenElevation() {
  return (
    <svg viewBox="0 0 520 360" className="elevation" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {/* wall units */}
        <rect x="40" y="40" width="130" height="100" />
        <rect x="170" y="40" width="130" height="100" />
        <line x1="105" y1="40" x2="105" y2="140" opacity="0.5" />
        <line x1="235" y1="40" x2="235" y2="140" opacity="0.5" />
        {/* hood */}
        <path d="M330 40h110l-16 30h-78z" />
        <path d="M368 40V20h34v20" />
        {/* worktop */}
        <rect x="30" y="210" width="440" height="14" />
        {/* base units */}
        <rect x="40" y="224" width="110" height="110" />
        <rect x="150" y="224" width="110" height="110" />
        <rect x="260" y="224" width="110" height="110" />
        <rect x="370" y="224" width="90" height="110" />
        <line x1="95" y1="224" x2="95" y2="334" opacity="0.5" />
        <line x1="205" y1="224" x2="205" y2="334" opacity="0.5" />
        <line x1="315" y1="224" x2="315" y2="334" opacity="0.5" />
        {/* sink */}
        <rect x="64" y="200" width="62" height="10" />
        <path d="M110 200v-26a8 8 0 0 1 8-8h14" />
        {/* cooktop */}
        <rect x="328" y="203" width="94" height="7" />
        <line x1="350" y1="199" x2="358" y2="199" />
        <line x1="392" y1="199" x2="400" y2="199" />
        {/* plinth */}
        <line x1="40" y1="344" x2="460" y2="344" />
      </g>
      {/* dimension lines */}
      <g stroke="var(--accent)" strokeWidth="1.2" fill="none">
        <line x1="22" y1="40" x2="22" y2="344" />
        <line x1="16" y1="40" x2="28" y2="40" />
        <line x1="16" y1="344" x2="28" y2="344" />
        <line x1="40" y1="356" x2="460" y2="356" />
        <line x1="40" y1="350" x2="40" y2="362" />
        <line x1="460" y1="350" x2="460" y2="362" />
      </g>
    </svg>
  );
}
