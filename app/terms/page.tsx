import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";

import { LegalPage } from "@/components/site/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description: "Terms of use for the Prettysync website.",
  path: "/terms",
});

// TODO: replace with reviewed terms of use before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="28 November 2026">
      <h2>Using this website</h2>
      <p>
        This website gives general information about {site.name} and its services. It is not an
        offer or a contract.
      </p>
      <h2>Services</h2>
      <p>
        Pilots and deployments are covered by a separate written agreement with each client. Those
        agreements take precedence over this page.
      </p>
      <h2>Content</h2>
      <p>
        The text, illustrations and design of this website belong to {site.name}. Please ask before
        reusing them.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>
        .
      </p>
    </LegalPage>
  );
}
