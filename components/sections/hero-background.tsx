/*
 * Hero background: a hairline grid that fades out towards the edges, with a
 * few camera style detection frames drifting slowly across it. Pure CSS and
 * SVG, decorative only, and still when reduced motion is set.
 */

const frames = [
  { className: "left-[58%] top-[18%] h-28 w-20 [animation-delay:0s]", label: "person" },
  { className: "left-[72%] top-[46%] h-20 w-32 [animation-delay:-4s]", label: "vehicle" },
  { className: "left-[84%] top-[70%] h-16 w-16 [animation-delay:-8s]", label: "part" },
];

export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-grid absolute inset-0" />
      <div className="absolute inset-0 hidden sm:block">
        {frames.map((frame) => (
          <div key={frame.label} className={`hero-frame absolute ${frame.className}`}>
            <span className="hero-frame-corners absolute inset-0" />
            <span className="absolute -top-5 left-0 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
              {frame.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
