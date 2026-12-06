import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { industries } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Industries() {
  const [first, ...rest] = industries;
  return (
    <Section id="industries" aria-labelledby="industries-heading">
      <SectionHeading
        id="industries-heading"
        eyebrow="Industries"
        title="Built for the businesses we know."
      />
      <div className="mt-14 grid gap-px border bg-border md:mt-20 md:grid-cols-2">
        <Reveal className="md:row-span-2">
          <IndustryCard industry={first} large />
        </Reveal>
        {rest.map((industry, index) => (
          <Reveal key={industry.slug} delay={(index + 1) * 0.06}>
            <IndustryCard industry={industry} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function IndustryCard({
  industry,
  large,
}: {
  industry: (typeof industries)[number];
  large?: boolean;
}) {
  return (
    <Link
      href={industry.href}
      className="group flex h-full flex-col bg-background p-6 transition-colors hover:bg-muted md:p-8"
    >
      <h3 className={cn("font-medium", large ? "text-2xl md:text-4xl" : "text-xl")}>
        {industry.name}
      </h3>
      <p className={cn("mt-3 text-muted-foreground", large && "md:max-w-[40ch] md:text-lg")}>
        {industry.summary}
      </p>
      <span className="mt-auto inline-flex items-center gap-2 pt-10 text-sm">
        {large ? "See what we build for workshops" : "Read more"}
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-4 transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
