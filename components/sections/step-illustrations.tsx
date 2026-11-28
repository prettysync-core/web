/*
 * Small product style panels for the How we work steps. They are drawn with
 * the site tokens only, and are decorative: the step text carries the meaning,
 * so each panel is hidden from assistive tech.
 */

import { cn } from "@/lib/utils";

function Panel({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div aria-hidden="true" className="flex h-full flex-col text-[11px] leading-none select-none">
      <div className="flex items-center justify-between border-b px-3 py-2.5">
        <span className="font-mono tracking-[0.12em] text-muted-foreground uppercase">{title}</span>
        {meta}
      </div>
      <div className="flex-1 p-3">{children}</div>
    </div>
  );
}

function Dot({ tone = "accent" }: { tone?: "accent" | "muted" }) {
  return (
    <span
      className={cn(
        "inline-block size-1.5 rounded-full",
        tone === "accent" ? "bg-accent" : "bg-muted-foreground/50",
      )}
    />
  );
}

/** Survey: the existing cameras on site, each checked for what it can see. */
export function SurveyIllustration() {
  const cameras = [
    { id: "CAM 01", place: "Parts store", status: "Usable", ok: true },
    { id: "CAM 02", place: "Service bay", status: "Usable", ok: true },
    { id: "CAM 03", place: "Entrance", status: "Re-aim", ok: false },
    { id: "CAM 04", place: "Yard", status: "Low light", ok: false },
  ];

  return (
    <Panel title="Site survey" meta={<span className="text-muted-foreground">4 cameras</span>}>
      <ul className="flex h-full flex-col justify-between">
        {cameras.map((camera) => (
          <li key={camera.id} className="flex items-center gap-3">
            <span className="w-12 shrink-0 font-mono text-muted-foreground">{camera.id}</span>
            <span className="flex-1 truncate text-foreground">{camera.place}</span>
            <span
              className={cn(
                "flex items-center gap-1.5 rounded-sm border px-1.5 py-1",
                camera.ok ? "text-foreground" : "text-muted-foreground",
              )}
            >
              <Dot tone={camera.ok ? "accent" : "muted"} />
              {camera.status}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** Pilot: one camera, one marked zone, a month of days being tracked. */
export function PilotIllustration() {
  const days = 30;
  const today = 12;

  return (
    <Panel
      title="Pilot · CAM 01"
      meta={
        <span className="flex items-center gap-1.5 text-foreground">
          <Dot />
          Live
        </span>
      }
    >
      <div className="flex h-full flex-col gap-3">
        <div className="relative flex-1 overflow-hidden rounded-sm border bg-muted">
          <div className="hero-grid absolute inset-0 [mask-image:none] opacity-60" />
          <div className="absolute top-[22%] left-[10%] h-[60%] w-[52%] border border-dashed border-border-strong">
            <span className="absolute right-1.5 bottom-1 font-mono text-[9px] tracking-[0.12em] text-muted-foreground uppercase">
              Zone
            </span>
          </div>
          <div className="absolute top-[30%] left-[18%] h-[44%] w-[13%] border border-accent">
            <span className="absolute -top-px left-[-1px] -translate-y-full bg-accent px-1 py-0.5 font-mono text-[9px] text-accent-foreground">
              Person
            </span>
          </div>
        </div>
        <div>
          <div className="flex gap-[3px]">
            {Array.from({ length: days }).map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-2 flex-1 rounded-[1px]",
                  index < today ? "bg-muted-foreground/60" : "bg-muted",
                  index === today - 1 && "bg-accent",
                )}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-muted-foreground">
            <span>Day {today}</span>
            <span>Day {days}</span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/** Deploy: every camera on one on site unit that keeps working offline. */
export function DeployIllustration() {
  const cameras = ["Parts store", "Service bay", "Entrance", "Yard"];

  return (
    <Panel
      title="Edge unit"
      meta={
        <span className="flex items-center gap-1.5 text-foreground">
          <Dot />
          Running
        </span>
      }
    >
      <div className="flex h-full flex-col justify-between">
        <div className="grid grid-cols-2 gap-2">
          {cameras.map((place) => (
            <div key={place} className="flex items-center gap-2 rounded-sm border px-2 py-2">
              <Dot />
              <span className="truncate text-foreground">{place}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2 border-t pt-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Internet</span>
            <span className="text-foreground">Down, recording locally</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Power</span>
            <span className="text-foreground">On backup</span>
          </div>
        </div>
      </div>
    </Panel>
  );
}
