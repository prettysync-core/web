/**
 * Line illustrations for the four how it works steps. Monochrome, one stroke
 * weight, drawn in currentColor so they follow the surrounding text colour.
 * Decorative: the step title and body carry the meaning.
 */
const common = {
  viewBox: "0 0 72 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

function Define() {
  return (
    <svg {...common} className="h-12 w-[72px]">
      <rect x="4.5" y="6.5" width="63" height="35" rx="2" />
      <rect x="26.5" y="17.5" width="19" height="13" rx="1" strokeDasharray="3 2.5" />
      <path d="M36 12v4M36 32v4M20 24h4M48 24h4" />
    </svg>
  );
}

function Data() {
  return (
    <svg {...common} className="h-12 w-[72px]">
      <rect x="4.5" y="12.5" width="26" height="19" rx="2" />
      <rect x="22.5" y="8.5" width="26" height="19" rx="2" />
      <rect x="40.5" y="16.5" width="26" height="19" rx="2" />
      <path d="M28 18.5l2.5 2.5 4.5-4.5" />
      <path d="M50 24.5l3 3M53 24.5l-3 3" />
    </svg>
  );
}

function Train() {
  return (
    <svg {...common} className="h-12 w-[72px]">
      <path d="M8.5 6.5v35h59" />
      <path d="M12 13c10 0 14 18 22 21.5 7 3 14 3.5 30 3.5" />
      <circle cx="20" cy="18" r="1.6" />
      <circle cx="34" cy="31" r="1.6" />
      <circle cx="50" cy="37" r="1.6" />
    </svg>
  );
}

function Deploy() {
  return (
    <svg {...common} className="h-12 w-[72px]">
      <path d="M4.5 12.5h9l5-3v12l-5-3h-9z" />
      <path d="M4.5 35.5h9l5-3v12l-5-3h-9z" />
      <rect x="27.5" y="17.5" width="17" height="13" rx="2" />
      <path d="M18.5 15.5h9M18.5 32.5h9M44.5 24h7" />
      <rect x="54.5" y="12.5" width="13" height="23" rx="2" />
      <path d="M59 32.5h4" />
    </svg>
  );
}

const illustrations = { "01": Define, "02": Data, "03": Train, "04": Deploy };

export function StepIllustration({ step }: { step: string }) {
  const Drawing = illustrations[step as keyof typeof illustrations];
  return Drawing ? <Drawing /> : null;
}
