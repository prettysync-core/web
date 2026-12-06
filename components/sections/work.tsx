import Link from "next/link";

import { Reveal, Section, SectionHeading } from "@/components/primitives";

import { WorkList } from "./work-list";

export function Work() {
  return (
    <Section aria-labelledby="work-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="work-heading"
          eyebrow="Work"
          title="What we have running, labelled for what it is."
        />
        <Reveal>
          <Link href="/work" className="text-sm text-accent underline">
            See the work
          </Link>
        </Reveal>
      </div>
      <WorkList className="mt-14 md:mt-20" />
    </Section>
  );
}
