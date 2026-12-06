import type { Metadata } from "next";

import { IndustryPage } from "@/components/site/industry-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Software for light manufacturing",
  description:
    "Production tracking, quality inspection on camera and safety monitoring for small factories. Start with a free half day on your floor.",
  path: "/industries/manufacturing",
});

export default function ManufacturingPage() {
  return (
    <IndustryPage
      eyebrow="Light manufacturing"
      title="Know what your floor made today, and what went wrong."
      intro="We build tracking, inspection and safety systems for small factories. We start with a free half day on your floor."
      problems={[
        {
          title: "Output is counted at the end of the day.",
          body: "By the time anyone knows a line was slow, the day is gone.",
        },
        {
          title: "Defects are found by the customer.",
          body: "Inspection depends on one tired person at the end of a shift.",
        },
        {
          title: "Safety rules are hard to check.",
          body: "Helmets, gloves and restricted areas cannot be watched by a supervisor all day.",
        },
      ]}
      services={[
        "custom-business-software",
        "computer-vision",
        "ai-automation",
        "private-ai",
        "support",
      ]}
    />
  );
}
