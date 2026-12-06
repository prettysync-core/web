import Link from "next/link";

import { cn } from "@/lib/utils";

const spokes = [
  [35.8, 10.3],
  [54.2, 26.0],
  [46.1, 48.9],
  [22.3, 52.8],
  [10.3, 35.8],
  [17.9, 15.1],
] as const;

/** The Neuron mark: a pink core linked to six nodes. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <g stroke="#f4f3f1" strokeOpacity={0.7} strokeWidth={3.6} strokeLinecap="round">
        {spokes.map(([x, y]) => (
          <line key={`${x}-${y}`} x1={32} y1={32} x2={x} y2={y} />
        ))}
        <line x1={35.8} y1={10.3} x2={54.2} y2={26.0} />
        <line x1={22.3} y1={52.8} x2={10.3} y2={35.8} />
      </g>
      <circle cx={32} cy={32} r={10} className="fill-accent" />
      {spokes.map(([x, y]) => (
        <circle key={`n-${x}-${y}`} cx={x} cy={y} r={5} fill="#f4f3f1" />
      ))}
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Prettysync home"
      className={cn(
        "inline-flex items-center gap-2.5 text-[22px] leading-none font-semibold tracking-[-0.03em] text-foreground md:text-[26px]",
        className,
      )}
    >
      <LogoMark className="size-7 shrink-0 md:size-8" />
      <span>
        <span className="text-accent">Pretty</span>sync
      </span>
    </Link>
  );
}
