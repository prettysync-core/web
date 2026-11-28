import { Reveal, Section, SectionHeading } from "@/components/primitives";

export function Technology() {
  return (
    <Section id="technology" aria-labelledby="technology-heading">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <SectionHeading
          id="technology-heading"
          eyebrow="Technology"
          title="Built for the site, not the demo"
        />
        <Reveal className="space-y-6 text-lg text-muted-foreground md:pt-10">
          <p>
            We build real time media pipelines. Video and audio are processed as they arrive, so an
            event becomes an alert in seconds, not at the end of the day.
          </p>
          <p>
            Our models run at the edge, on hardware at your site. Footage does not need to travel to
            a data centre to be understood.
          </p>
          <p>
            We design offline first. When the connection drops or the power cuts out, the system
            keeps recording and catches up when it comes back.
          </p>
          <p>
            We measure false positive rates and report them. An alert system that cries wolf gets
            switched off, so we treat false alarms as a number we are responsible for.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
