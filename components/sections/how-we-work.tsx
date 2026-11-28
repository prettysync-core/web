import { Reveal, Section, SectionHeading } from "@/components/primitives";

import { DeployIllustration, PilotIllustration, SurveyIllustration } from "./step-illustrations";

const steps = [
  {
    number: "01",
    title: "Survey",
    body: "We visit the site, look at the cameras and the workflow, and measure what is actually going wrong.",
    Illustration: SurveyIllustration,
  },
  {
    number: "02",
    title: "Pilot",
    body: "One camera, one problem, one month. You see real numbers before you commit.",
    Illustration: PilotIllustration,
  },
  {
    number: "03",
    title: "Deploy",
    body: "We install, train your team and stay responsible for the false alarm rate.",
    Illustration: DeployIllustration,
  },
];

export function HowWeWork() {
  return (
    <Section id="how-we-work" aria-labelledby="how-heading">
      <SectionHeading
        id="how-heading"
        eyebrow="How we work"
        title="Small first, then everywhere it works"
      />
      <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-0 md:divide-x">
        {steps.map(({ number, title, body, Illustration }, index) => (
          <Reveal
            as="li"
            key={number}
            delay={index * 0.08}
            className="md:px-8 md:first:pl-0 md:last:pr-0"
          >
            <div className="h-40 border p-4 text-muted-foreground">
              <Illustration />
            </div>
            <p className="mt-8 font-mono text-sm text-muted-foreground">{number}</p>
            <h3 className="mt-2 text-xl font-medium">{title}</h3>
            <p className="mt-3 max-w-[36ch] text-muted-foreground">{body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
