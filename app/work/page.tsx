import type { Metadata } from "next";

import { CtaBlock, PageHeader, Section } from "@/components/primitives";
import { WorkList } from "@/components/sections/work-list";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "A pilot running with an automobile service workshop, and demo builds of a voice booking agent and number plate recognition.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow="Work"
        title="What we have running, labelled for what it is."
        intro="We are a young company, so we will not show you client logos we do not have. Here is one pilot in progress and the demos we can show you in person."
      />
      <Section aria-label="Pilot and demos">
        <WorkList />
        <p className="mt-8 max-w-[60ch] text-sm text-muted-foreground">
          A demo build is something we built to show what is possible. It is not a delivered client
          project. A pilot is a real deployment that is still in progress.
        </p>
      </Section>
      <CtaBlock />
    </main>
  );
}
