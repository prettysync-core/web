/*
 * Line illustrations for the How we work steps. Drawn with currentColor so
 * they follow the text tokens. Decorative, so hidden from assistive tech.
 */

const common = {
  viewBox: "0 0 240 140",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
  className: "h-full w-full",
};

/** Survey: a floor plan with two existing cameras and their fields of view. */
export function SurveyIllustration() {
  return (
    <svg {...common}>
      <rect x="20" y="16" width="200" height="108" rx="2" opacity="0.5" />
      <path d="M20 70h70M130 16v50M130 96v28" opacity="0.5" />
      <path d="M28 24l46 28M28 24l18 46" strokeDasharray="3 4" opacity="0.6" />
      <rect x="22" y="18" width="10" height="7" rx="1" />
      <path d="M212 24l-40 22M212 24l-14 44" strokeDasharray="3 4" opacity="0.6" />
      <rect x="208" y="18" width="10" height="7" rx="1" />
      <circle cx="160" cy="92" r="14" />
      <path d="M170 102l12 12" />
      <path d="M152 92h16M160 84v16" opacity="0.6" />
    </svg>
  );
}

/** Pilot: one camera, one marked zone, one month of days. */
export function PilotIllustration() {
  return (
    <svg {...common}>
      <rect x="24" y="30" width="30" height="16" rx="2" />
      <path d="M54 38h8M30 46l-4 10" />
      <path d="M62 34l58 30M62 42l26 54" strokeDasharray="3 4" opacity="0.6" />
      <rect x="86" y="68" width="34" height="26" rx="1" />
      <path d="M86 68l6-6M120 68l6-6" opacity="0.5" />
      <g opacity="0.5">
        {Array.from({ length: 30 }).map((_, index) => {
          const col = index % 6;
          const row = Math.floor(index / 6);
          return (
            <rect key={index} x={150 + col * 12} y={30 + row * 16} width="7" height="7" rx="1" />
          );
        })}
      </g>
      <rect x="150" y="94" width="7" height="7" rx="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Deploy: several cameras wired to one on site edge unit. */
export function DeployIllustration() {
  return (
    <svg {...common}>
      {[24, 62, 100].map((y) => (
        <g key={y}>
          <rect x="24" y={y} width="26" height="14" rx="2" />
          <path d={`M50 ${y + 7}h40l30 ${63 - y}`} opacity="0.5" />
        </g>
      ))}
      <rect x="120" y="54" width="44" height="32" rx="2" />
      <path d="M128 64h28M128 72h18" opacity="0.6" />
      <path d="M164 70h22" opacity="0.5" />
      <rect x="186" y="50" width="26" height="42" rx="4" />
      <path d="M195 84h8" />
    </svg>
  );
}
