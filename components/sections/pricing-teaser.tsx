import Link from "next/link";

import { Reveal, Section, SectionHeading } from "@/components/primitives";

import { PricingCards } from "./pricing-cards";

export function PricingTeaser() {
  return (
    <Section aria-labelledby="pricing-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="pricing-heading"
          eyebrow="Pricing"
          title="Start with one module, at a fixed price."
        />
        <Reveal>
          <Link href="/pricing" className="text-sm text-accent underline">
            See pricing
          </Link>
        </Reveal>
      </div>
      <PricingCards className="mt-14 md:mt-20" />
    </Section>
  );
}
