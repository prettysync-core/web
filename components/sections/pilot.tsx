import { Reveal, Section, SectionHeading } from "@/components/primitives";

const rows = [
  {
    label: "The problem",
    body: "Parts leave the store without being recorded. Stock counts drift, jobs wait for parts that should be on the shelf, and nobody can say where the gap started.",
  },
  {
    label: "The approach",
    body: "Camera based identification of who is at the store, combined with access events at the door and reading of part labels. Each movement becomes a record with a time and a person, without anyone stopping to write it down.",
  },
  {
    label: "What we are measuring",
    body: "How many part movements are recorded automatically compared with the store's own records, how quickly an unrecorded movement is flagged, and how often the system raises a false alarm.",
  },
];

export function Pilot() {
  return (
    <Section id="pilot" aria-labelledby="pilot-heading">
      <SectionHeading
        id="pilot-heading"
        eyebrow="Pilot in focus"
        title="An automobile service workshop parts store"
      />
      <Reveal className="mt-14 border md:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4 md:px-8">
          <p className="text-sm">Client name withheld</p>
          <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            In progress
          </p>
        </div>
        <dl className="divide-y">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-2 px-6 py-6 md:grid-cols-[14rem_1fr] md:gap-8 md:px-8 md:py-8"
            >
              <dt className="font-medium">{row.label}</dt>
              <dd className="max-w-[60ch] text-muted-foreground">{row.body}</dd>
            </div>
          ))}
        </dl>
        <p className="border-t px-6 py-4 text-sm text-muted-foreground md:px-8">
          The pilot is still running. We will publish results once they are measured, not before.
        </p>
      </Reveal>
    </Section>
  );
}
