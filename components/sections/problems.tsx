import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { problems } from "@/lib/content";

export function Problems() {
  return (
    <Section aria-labelledby="problems-heading">
      <SectionHeading
        id="problems-heading"
        eyebrow="What we see"
        title="The same few problems, in almost every business we visit."
      />
      <ul className="mt-14 grid border-t sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
        {problems.map((problem, index) => (
          <Reveal
            as="li"
            key={problem.title}
            delay={index * 0.06}
            className="border-b py-8 sm:px-6 sm:odd:border-r sm:odd:pl-0 lg:border-r lg:border-b-0 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0 lg:[&:not(:first-child)]:pl-6"
          >
            <p className="font-mono text-sm text-muted-foreground">0{index + 1}</p>
            <h3 className="mt-4 text-xl font-medium">{problem.title}</h3>
            <p className="mt-3 text-muted-foreground">{problem.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
