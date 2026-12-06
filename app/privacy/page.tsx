import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";

import { LegalPage } from "@/components/site/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How Prettysync handles personal information.",
  path: "/privacy",
});

// TODO: replace with a reviewed privacy policy before launch.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="6 December 2026">
      <h2>Who we are</h2>
      <p>
        {site.name} is a software company based in {site.location}. This page explains what personal
        information we collect through this website and what we do with it.
      </p>
      <h2>What we collect</h2>
      <p>
        When you book an audit we receive your name, business name, phone number, the type of
        business, and anything else you choose to tell us, such as your email address or town. We
        use them only to arrange the audit and reply to you.
      </p>
      <h2>Data at client sites</h2>
      <p>
        Business data and camera footage handled for clients are covered by the agreement with each
        client. This website does not collect either.
      </p>
      <h2>Cookies</h2>
      <p>This website does not use advertising or tracking cookies.</p>
      <h2>Your rights</h2>
      <p>
        You can ask us what we hold about you, or ask us to delete it, by writing to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
