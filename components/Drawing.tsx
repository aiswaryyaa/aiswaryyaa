import type { ReactNode } from "react";

const ink = "#2B1A10";

const drawings = {
  map: {
    viewBox: "0 0 220 160",
    art: (
      <>
        <path d="M14 30 76 14l68 18 62-18v116l-62 18-68-18-62 16z" fill="#DCEBD5" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <path d="M76 14v116M144 32v116" stroke={ink} strokeWidth="2" />
        <path d="M40 122C40 80 100 112 108 80s40-6 62-36" fill="none" stroke="#A33B14" strokeWidth="4" strokeDasharray="7 7" strokeLinecap="round" />
        <circle cx="40" cy="122" r="8" fill={ink} />
        <circle cx="172" cy="42" r="11" fill="#E4572E" stroke={ink} strokeWidth="3" />
      </>
    ),
  },
  laptop: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <rect x="34" y="8" width="172" height="118" rx="10" fill="#C9CEDA" stroke={ink} strokeWidth="3" />
        <rect x="44" y="18" width="152" height="96" rx="4" fill="#1E2A44" />
        <path d="M58 38h46M70 54h70M70 70h38M118 70h40M58 86h58" stroke="#8FE3B0" strokeWidth="6" strokeLinecap="round" />
        <path d="M12 130h216l-14 20H26z" fill="#DCE0EA" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="182" cy="96" r="14" fill="#FFCB47" stroke={ink} strokeWidth="2" />
        <path d="m175 96 5 5 9-10" fill="none" stroke={ink} strokeWidth="3" />
      </>
    ),
  },
  bicycle: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <path d="M8 14 232 6l-6 146-214-4z" fill="#FFF9EC" stroke="#D8CBB5" strokeWidth="2" />
        <g fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="62" cy="104" r="34" />
          <circle cx="178" cy="104" r="34" />
          <path d="M62 104 94 62h62M94 62l22 42H62M116 104l40-42 22 42M156 62l-6-18h16M94 62l-5-12M80 50h20" />
        </g>
        <circle cx="116" cy="104" r="8" fill="#E4572E" />
      </>
    ),
  },
  "boarding-pass": {
    viewBox: "0 0 260 130",
    art: (
      <>
        <rect x="4" y="8" width="252" height="112" rx="12" fill="#FFF6E5" stroke={ink} strokeWidth="3" />
        <path d="M4 20a12 12 0 0 1 12-12h228a12 12 0 0 1 12 12v18H4z" fill="#E4572E" stroke={ink} strokeWidth="3" />
        <path d="M188 40v78" stroke={ink} strokeWidth="2" strokeDasharray="5 5" />
        <g fill={ink} fontFamily="var(--font-typewriter)" fontWeight="700">
          <text x="18" y="29" fontSize="14">BOARDING PASS</text>
          <text x="18" y="75" fontSize="22">HERE</text>
          <text x="134" y="76" fontSize="26">???</text>
          <text x="18" y="102" fontSize="12">trips</text>
        </g>
        <path d="M80 68h40m-9-8 11 8-11 8" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <path d="M202 56v48m7-48v48m4-48v48m9-48v48m6-48v48m8-48v48" stroke={ink} strokeWidth="3" />
      </>
    ),
  },
  "paper-plane": {
    viewBox: "0 0 220 140",
    art: (
      <>
        <path d="M8 62 212 10l-66 118-42-34z" fill="#FFFFFF" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <path d="M212 10 66 76l8 52 30-34z" fill="#CFE0F5" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      </>
    ),
  },
  mountains: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <rect width="240" height="160" fill="#CFE0F5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="188" cy="40" r="17" fill="#FFCB47" />
          <path d="M-6 166 70 50l44 62 28-34 104 88z" fill="#DCEBD5" />
          <path d="m52 78 18 12 16-16" fill="none" />
        </g>
        <path d="M20 156c50-24 90 4 128-14s54-8 80-14" fill="none" stroke="#A33B14" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" />
      </>
    ),
  },
  yoga: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <rect width="240" height="160" fill="#FFF6E5" />
        <path d="M36 138h168" stroke="#1F5C5A" strokeWidth="10" strokeLinecap="round" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="120" cy="38" r="14" fill="#FFCB47" />
          <path d="M104 60q16-8 32 0l5 46H99z" fill="#E4572E" />
          <path d="M104 64 78 92l-12 28M136 64l26 28 12 28" fill="none" />
          <path d="M99 106c-22 4-40 14-34 22 8 8 50-4 55-8 5 4 47 16 55 8 6-8-12-18-34-22z" fill="#CFE0F5" />
        </g>
      </>
    ),
  },
  swimming: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <rect width="240" height="160" fill="#CFE0F5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 104q36-26 92-14l14 16z" fill="#E4572E" />
          <path d="M126 96 142 50l46 40" fill="none" strokeWidth="20" />
          <path d="M126 96 142 50l46 40" fill="none" stroke="#FFCB47" strokeWidth="12" />
          <circle cx="154" cy="88" r="17" fill="#FFCB47" />
          <path d="M137 86a17 17 0 0 1 34 0z" fill="#1F5C5A" />
          <path d="M-4 104q16-14 31 0t31 0 31 0 31 0 31 0 31 0 31 0 31 0v64H-4z" fill="#8FBBD9" />
        </g>
        <path d="M24 134q12-9 24 0t24 0M136 136q12-9 24 0t24 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  dancing: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <rect width="240" height="160" fill="#F6D9CF" />
        <path d="M52 142h136" stroke="#1F5C5A" strokeWidth="8" strokeLinecap="round" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M112 100 106 138h-12M130 100l30 14-6 22" fill="none" />
          <path d="M108 82h26l26 26q-36 14-74 2z" fill="#CFE0F5" />
          <path d="M108 56q13-7 26 0l1 28h-28z" fill="#E4572E" />
          <path d="M108 58 86 44 98 20M134 58l28 6 20-20" fill="none" />
          <circle cx="122" cy="34" r="14" fill="#FFCB47" />
          <path d="M44 74V48l18-5v26" fill="none" />
          <circle cx="39" cy="74" r="5" fill={ink} />
          <circle cx="57" cy="69" r="5" fill={ink} />
          <path d="M204 96V74l8 6" fill="none" />
          <circle cx="199" cy="96" r="5" fill={ink} />
        </g>
      </>
    ),
  },
  sketch: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <rect width="240" height="160" fill="#DCEBD5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M38 28h120v106H38z" fill="#fff" transform="rotate(-4 98 80)" />
          <path d="M58 108c14-40 26-40 32-14s20 10 34-28" fill="none" stroke="#A33B14" strokeWidth="5" />
          <path d="m126 66 8-24 62-30 14 24-62 34z" fill="#FFCB47" transform="rotate(8 160 40)" />
        </g>
      </>
    ),
  },
  fort: {
    viewBox: "0 0 240 180",
    art: (
      <>
        <rect width="240" height="180" fill="#FFF6E5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="196" cy="38" r="17" fill="#FFCB47" />
          <path d="M-6 190v-34q126-42 252 0v34z" fill="#E7DCCB" />
          <path d="M36 146V84h12V70h12v14h12V70h12v14h12v18h48V84h12V70h12v14h12V70h12v14h12v62q-84-26-168 0z" fill="#E59A6F" />
          <path d="M106 134v-14q14-20 28 0v14" fill="#2B1A10" />
        </g>
      </>
    ),
  },
  peaks: {
    viewBox: "0 0 240 180",
    art: (
      <>
        <rect width="240" height="180" fill="#DCEBD5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-6 190 84 44l48 72 30-40 90 114z" fill="#fff" />
          <path d="m62 80 20 14 20-22M144 100l16 10 16-14" fill="none" />
          <circle cx="196" cy="40" r="17" fill="#FFCB47" />
        </g>
      </>
    ),
  },
  coffee: {
    viewBox: "0 0 240 180",
    art: (
      <>
        <rect width="240" height="180" fill="#DCEBD5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-6 120q60-50 128-4t124-20v100H-6z" fill="#7FB58A" />
          <path d="M-6 152q70-30 130 0t122-4v40H-6z" fill="#1F5C5A" />
          <path d="M92 76h56v26a28 28 0 0 1-56 0zM148 82h8a12 12 0 0 1 0 24h-10" fill="#fff" />
          <path d="M108 62q-8-10 0-20M128 62q-8-10 0-20" fill="none" />
        </g>
      </>
    ),
  },
  villa: {
    viewBox: "0 0 240 180",
    art: (
      <>
        <rect width="240" height="180" fill="#CFE0F5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 190V72h144v118z" fill="#FFCB47" />
          <path d="M36 72h168l-14-22H50z" fill="#fff" />
          <path d="M68 112V96q12-16 24 0v16zM148 112V96q12-16 24 0v16zM104 190v-44q16-22 32 0v44z" fill="#fff" />
          <path d="M48 128h144" fill="none" />
        </g>
      </>
    ),
  },
  towers: {
    viewBox: "0 0 240 180",
    art: (
      <>
        <rect width="240" height="180" fill="#CFE0F5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 190V76l12-18 6-32 6 32 12 18v114zM142 190V76l12-18 6-32 6 32 12 18v114z" fill="#C9CEDA" />
          <path d="M98 112h44M62 100h36M62 126h36M62 152h36M142 100h36M142 126h36M142 152h36" fill="none" />
        </g>
      </>
    ),
  },
  beach: {
    viewBox: "0 0 240 180",
    art: (
      <>
        <rect width="240" height="180" fill="#CFE0F5" />
        <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="48" r="20" fill="#FFCB47" />
          <path d="M-6 130q60-22 126 0t126 0v60H-6z" fill="#FFF6E5" />
          <path d="M168 134q-2-42 8-70" fill="none" />
          <path d="M176 64q-30-18-46 8 26-12 46-8 28-20 44 6-22-10-44-6-10 18-4 38 10-18 4-38z" fill="#7FB58A" />
        </g>
      </>
    ),
  },
  // For anything without its own drawing yet.
  default: {
    viewBox: "0 0 240 160",
    art: (
      <>
        <rect width="240" height="160" fill="#FFF6E5" />
        <path d="m120 32 15 32 35 4-26 24 7 35-31-17-31 17 7-35-26-24 35-4z" fill="#FFCB47" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 40v16M36 48h16M196 108v16M188 116h16" stroke="#A33B14" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
} satisfies Record<string, { viewBox: string; art: ReactNode }>;

export type DrawingName = keyof typeof drawings;

/**
 * One of the site's drawings, by name. Drawings only decorate, so screen readers skip them.
 * With `fill`, it fills the shape its frame sets, and the edges are cropped if needed.
 */
export function Drawing({ name, fill = false }: { name: DrawingName; fill?: boolean }) {
  const { viewBox, art } = drawings[name];
  return (
    <svg className="drawing" viewBox={viewBox} preserveAspectRatio={fill ? "xMidYMid slice" : undefined} aria-hidden="true">
      {art}
    </svg>
  );
}
