import type { Metadata } from "next";

import { CtaBlock, PageHeader, Reveal, Section } from "@/components/primitives";
import { steps } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "How we work",
  description:
    "We come and look, we build the smallest useful piece first, and we keep it running. A project with a clear end, at a fixed price.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow="How we work"
        title="Three steps, and you can stop after any of them."
        intro="Projects that never end are the reason many owners stop trusting developers. Ours are small, fixed and finished before the next one starts."
      />
      <Section aria-label="Steps">
        <ol className="border-t">
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              className="grid gap-6 border-b py-10 md:grid-cols-[6rem_1fr_1fr] md:gap-10 md:py-14"
            >
              <p className="font-mono text-sm text-muted-foreground">0{index + 1}</p>
              <div>
                <h2 className="text-2xl font-medium md:text-3xl">{step.title}</h2>
                <p className="mt-4 text-muted-foreground">{step.body}</p>
              </div>
              <ul className="space-y-3 text-sm">
                {step.detail.map((item) => (
                  <li key={item} className="border-b pb-3 last:border-b-0">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Section>
      <CtaBlock />
    </main>
  );
}
