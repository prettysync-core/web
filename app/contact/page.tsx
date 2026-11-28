import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";

import { ContactForm } from "@/components/contact/contact-form";
import { Eyebrow, Section } from "@/components/primitives";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Tell Prettysync what is going wrong on site. We reply within two working days.",
  path: "/contact",
});

const nextSteps = [
  "We read your message and reply within two working days.",
  "If it looks like a fit, we arrange a site survey.",
  "After the survey you get a clear proposal for a one month pilot.",
];

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Section divider={false} className="pt-16 md:pt-24">
        <div className="grid gap-14 md:grid-cols-[1fr_1.3fr] md:gap-20">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-6 text-4xl font-medium sm:text-5xl md:text-6xl">Talk to us</h1>
            <p className="mt-6 max-w-[40ch] text-lg text-muted-foreground">
              Tell us about the site, the cameras and the problem. Plain language is fine.
            </p>

            <h2 className="mt-12 text-sm font-medium">What happens next</h2>
            <ol className="mt-4 space-y-3 text-muted-foreground">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="font-mono text-sm leading-[1.65]">0{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <dl className="mt-12 space-y-4 border-t pt-8 text-sm">
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="text-accent underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Office</dt>
                <dd className="mt-1">{site.location}</dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
