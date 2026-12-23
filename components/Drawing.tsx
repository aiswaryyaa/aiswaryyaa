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
} satisfies Record<string, { viewBox: string; art: ReactNode }>;

export type DrawingName = keyof typeof drawings;

/** One of the site's drawings, by name. Drawings only decorate, so screen readers skip them. */
export function Drawing({ name }: { name: DrawingName }) {
  const { viewBox, art } = drawings[name];
  return (
    <svg className="drawing" viewBox={viewBox} aria-hidden="true">
      {art}
    </svg>
  );
}
