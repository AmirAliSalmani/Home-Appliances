/** Simple line icons, one per category. Decorative: always aria-hidden. */
const paths: Record<string, React.ReactNode> = {
  sinks: (
    <>
      <rect x="6" y="20" width="52" height="26" rx="2" />
      <rect x="12" y="26" width="18" height="14" rx="1" />
      <rect x="34" y="26" width="18" height="14" rx="1" />
      <path d="M32 20v-8a6 6 0 0 1 6-6h6" />
    </>
  ),
  hoods: (
    <>
      <path d="M22 6h20v16l12 22H10l12-22z" />
      <path d="M16 52h32M24 58h16" />
    </>
  ),
  ovens: (
    <>
      <rect x="8" y="8" width="48" height="48" rx="3" />
      <path d="M8 20h48" />
      <rect x="16" y="26" width="32" height="24" rx="1" />
      <circle cx="18" cy="14" r="1.5" />
      <circle cx="26" cy="14" r="1.5" />
    </>
  ),
  cooktops: (
    <>
      <rect x="6" y="14" width="52" height="36" rx="3" />
      <circle cx="22" cy="26" r="6" />
      <circle cx="42" cy="26" r="6" />
      <circle cx="22" cy="42" r="4" />
      <circle cx="42" cy="42" r="4" />
    </>
  ),
  faucets: (
    <>
      <path d="M20 54V28a10 10 0 0 1 10-10h14" />
      <path d="M44 18v8M40 26h8" />
      <path d="M14 54h16" />
    </>
  ),
  hardware: (
    <>
      <rect x="10" y="10" width="20" height="44" rx="2" />
      <rect x="34" y="18" width="20" height="28" rx="2" />
      <circle cx="20" cy="22" r="2" />
      <circle cx="20" cy="42" r="2" />
    </>
  ),
  mdf: (
    <>
      <path d="M8 40 32 52l24-12-24-12z" />
      <path d="M8 32 32 44l24-12" />
      <path d="M8 24 32 36l24-12-24-12z" />
    </>
  ),
};

export function CategoryIcon({ slug, size = 48 }: { slug: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[slug] ?? <rect x="10" y="10" width="44" height="44" rx="3" />}
    </svg>
  );
}
