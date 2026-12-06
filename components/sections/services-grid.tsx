import Link from "next/link";

import { Reveal, Section, SectionHeading, ServiceCard } from "@/components/primitives";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Seven service lines on a hairline grid, no single line ahead of the others. */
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
      <ul
        className={cn(
          "grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-3",
          heading && "mt-14 md:mt-20",
        )}
      >
        {services.map((service, index) => (
          <Reveal
            as="li"
            key={service.slug}
            delay={(index % 3) * 0.06}
            className={index === services.length - 1 ? "sm:col-span-2 lg:col-span-3" : undefined}
          >
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
