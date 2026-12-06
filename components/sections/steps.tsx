import Link from "next/link";

import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { steps } from "@/lib/content";

export function Steps() {
  return (
    <Section id="how-we-work" aria-labelledby="steps-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="steps-heading"
          eyebrow="How we work"
          title="Small first, then what works."
        />
        <Reveal>
          <Link href="/process" className="text-sm text-accent underline">
            How an engagement runs
          </Link>
        </Reveal>
      </div>
      <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-0 md:divide-x">
        {steps.map((step, index) => (
          <Reveal
            as="li"
            key={step.title}
            delay={index * 0.06}
            className="md:px-8 md:first:pl-0 md:last:pr-0"
          >
            <p className="font-mono text-sm text-muted-foreground">0{index + 1}</p>
            <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
            <p className="mt-3 text-muted-foreground">{step.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
