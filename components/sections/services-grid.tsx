import Link from "next/link";

import { Reveal, Section, SectionHeading, ServiceCard } from "@/components/primitives";
import { services } from "@/lib/content";

/** The seven lines in the brief's order, on a hairline grid. */
export function ServicesGrid({ heading = true }: { heading?: boolean }) {
  return (
    <Section id="services" aria-labelledby={heading ? "services-heading" : undefined}>
      {heading ? (
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="services-heading"
            eyebrow="What we build"
            title="Named after what you get, not what we build it with."
          />
          <Reveal>
            <Link href="/services" className="text-sm text-accent underline">
              All services
            </Link>
          </Reveal>
        </div>
      ) : null}
      <ul className="mt-14 grid gap-px border bg-border sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal
            as="li"
            key={service.slug}
            delay={(index % 3) * 0.06}
            className={
              service.featured
                ? "sm:col-span-2 lg:col-span-1 lg:row-span-2"
                : index === services.length - 1
                  ? "sm:col-span-2"
                  : undefined
            }
          >
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
