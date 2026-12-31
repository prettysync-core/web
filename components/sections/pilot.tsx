import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { pilot } from "@/lib/content";

const rows = [
  { label: "The problem", body: pilot.problem },
  { label: "The approach", body: pilot.approach },
  { label: "What we measure", body: pilot.measuring },
];

export function Pilot() {
  return (
    <Section id="pilot" aria-labelledby="pilot-heading" className="scroll-mt-24">
      <SectionHeading id="pilot-heading" eyebrow={pilot.eyebrow} title={pilot.title} />
      <Reveal className="mt-6">
        <p className="font-mono text-sm text-muted-foreground">{pilot.sector}</p>
      </Reveal>
      <dl className="mt-12 border-t md:mt-16">
        {rows.map((row, index) => (
          <Reveal
            key={row.label}
            delay={index * 0.05}
            className="grid gap-3 border-b py-8 md:grid-cols-[14rem_1fr] md:gap-10 md:py-10"
          >
            <dt className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase md:pt-1">
              {row.label}
            </dt>
            <dd className="max-w-[68ch] text-muted-foreground">{row.body}</dd>
          </Reveal>
        ))}
      </dl>
      <Reveal className="mt-10">
        <p className="max-w-[60ch] border-l-2 border-border-strong pl-5 text-foreground">
          {pilot.status}
        </p>
      </Reveal>
    </Section>
  );
}
