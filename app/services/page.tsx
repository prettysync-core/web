import type { Metadata } from "next";

import { CtaBlock, PageHeader } from "@/components/primitives";
import { ServicesGrid } from "@/components/sections/services-grid";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Business software, websites, automation, camera systems, voice and chat assistants, private AI and monthly support, built in Colombo.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow="Services"
        title="Seven things we build, named after what you get."
        intro="Most clients start with one of the first three. Every one of them can come with a monthly support plan."
      />
      <ServicesGrid heading={false} />
      <CtaBlock />
    </main>
  );
}
