import Link from "next/link";

import { CtaBlock, PageHeader, Reveal, Section, SectionHeading } from "@/components/primitives";
import { getService } from "@/lib/content";

type IndustryPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  problems: { title: string; body: string }[];
  services: string[];
};

/** Shorter industry pages share this layout. The workshop page is its own. */
export function IndustryPage({ eyebrow, title, intro, problems, services }: IndustryPageProps) {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />

      <Section aria-labelledby="industry-problems">
        <SectionHeading
          id="industry-problems"
          eyebrow="What we look for"
          title="Where the time and money go."
        />
        <ul className="mt-14 grid border-t md:mt-20 md:grid-cols-3">
          {problems.map((problem, index) => (
            <Reveal
              as="li"
              key={problem.title}
              delay={index * 0.06}
              className="border-b py-8 md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <h3 className="text-xl font-medium">{problem.title}</h3>
              <p className="mt-3 text-muted-foreground">{problem.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="industry-services">
        <SectionHeading
          id="industry-services"
          eyebrow="What we build"
          title="Where we would start."
        />
        <ul className="mt-14 divide-y border-y md:mt-20">
          {services.map((slug) => {
            const service = getService(slug);
            if (!service) return null;
            return (
              <Reveal as="li" key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="flex flex-col gap-1 py-6 transition-colors hover:text-accent md:flex-row md:items-baseline md:justify-between"
                >
                  <span className="text-lg font-medium">{service.headline}</span>
                  <span className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
                    {service.subtitle}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <CtaBlock />
    </main>
  );
}
