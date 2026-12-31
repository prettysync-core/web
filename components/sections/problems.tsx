import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { problems } from "@/lib/content";

export function Problems() {
  return (
    <Section aria-labelledby="problems-heading">
      <SectionHeading
        id="problems-heading"
        eyebrow="The problem"
        title="Recording is not the same as knowing."
      />
      <ul className="mt-14 border-t md:mt-20">
        {problems.map((problem, index) => (
          <Reveal
            as="li"
            key={problem.title}
            delay={index * 0.05}
            className="grid gap-2 border-b py-7 md:grid-cols-[6rem_1fr_1fr] md:items-baseline md:gap-8 md:py-9"
          >
            <p className="font-mono text-sm text-muted-foreground">0{index + 1}</p>
            <h3 className="text-xl font-medium md:text-2xl">{problem.title}</h3>
            <p className="text-muted-foreground">{problem.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
