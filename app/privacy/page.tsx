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
    <LegalPage title="Privacy" updated="28 November 2026">
      <h2>Who we are</h2>
      <p>
        {site.name} is a computer vision company based in {site.location}. This page explains what
        personal information we collect through this website and what we do with it.
      </p>
      <h2>What we collect</h2>
      <p>
        When you use the contact form we receive your name, company, email address and message. We
        use them only to reply to you.
      </p>
      <h2>Camera footage at client sites</h2>
      <p>
        Footage processed for clients is covered by the agreement with each client. This website
        does not collect any camera footage.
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
