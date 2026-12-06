import type { Metadata } from "next";

import { CtaBlock, PageHeader, Reveal, Section } from "@/components/primitives";
import { PricingCards } from "@/components/sections/pricing-cards";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Start with one module at a fixed price. Grow into a full system once it has proved itself, with an optional monthly support plan.",
  path: "/pricing",
});

const notes = [
  {
    title: "Fixed price, agreed before we start.",
    body: "After the audit we quote one module, one price and one date. The price does not move unless you change what you asked for.",
  },
  {
    title: "Pay in stages.",
    body: "Part at the start and the rest when it is working in your business.",
  },
  {
    title: "Everything in your name.",
    body: "Domains, hosting accounts and data belong to you. If you stop working with us, you keep all of it.",
  },
];

export default function PricingPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow="Pricing"
        title="Start small, at a fixed price."
        intro="Most owners start with one module that fixes their most expensive problem. The exact price comes after the free audit, once we have seen how you work."
      />
      <Section aria-label="Price bands">
        <PricingCards detailed />
      </Section>
      <Section aria-labelledby="pricing-notes">
        <h2 id="pricing-notes" className="sr-only">
          How payment works
        </h2>
        <ul className="grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x">
          {notes.map((note, index) => (
            <Reveal
              as="li"
              key={note.title}
              delay={index * 0.06}
              className="md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <h3 className="text-xl font-medium">{note.title}</h3>
              <p className="mt-3 text-muted-foreground">{note.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>
      <CtaBlock />
    </main>
  );
}
