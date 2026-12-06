import type { Metadata } from "next";

import { IndustryPage } from "@/components/site/industry-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Software for retail and wholesale",
  description:
    "Stock you can count, credit you can track, and customers who come back. Start with a free half day at your shop or warehouse.",
  path: "/industries/retail-and-wholesale",
});

export default function RetailPage() {
  return (
    <IndustryPage
      eyebrow="Retail and wholesale"
      title="Stock you can count, and credit you can track."
      intro="We build stock, billing and customer systems for shops and wholesalers. We start with a free half day at your place."
      problems={[
        {
          title: "Nobody knows what is on the shelf.",
          body: "Stock runs out on fast items while slow items sit for months.",
        },
        {
          title: "Credit lives in a notebook.",
          body: "Who owes what, and since when, depends on one person remembering.",
        },
        {
          title: "Customers buy once.",
          body: "There is no simple way to tell regulars about new stock or offers.",
        },
      ]}
      services={[
        "custom-business-software",
        "websites",
        "voice-and-chat-assistants",
        "ai-automation",
        "support",
      ]}
    />
  );
}
