import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { ContactActions, Eyebrow, Section } from "@/components/primitives";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Book a site visit",
  description:
    "We spend half a day at your site, look at the cameras you already have, and tell you in writing whether a model can be taught to catch the problem. Free, whether or not you hire us.",
  path: "/contact",
});

const visit = [
  "We call you to fix a day that suits you.",
  "We spend half a day on site, look at the cameras you already have, and define the problem precisely enough to measure it.",
  "Within a few days you get a written assessment saying whether a dataset can teach a model this task.",
  "If it can, we quote a pilot at a fixed price. If it cannot, we say so plainly and the assessment is yours to keep.",
];

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Section divider={false} className="pt-16 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="animate-rise">
            <Eyebrow>Free, no obligation</Eyebrow>
            <h1 className="mt-6 text-4xl font-medium sm:text-5xl md:text-6xl">
              Book a site visit
            </h1>
            <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground">
              Half a day at your site, a written assessment, and no sales pitch.
            </p>

            <h2 className="mt-12 text-sm font-medium">What happens</h2>
            <ol className="mt-4 space-y-4 text-muted-foreground">
              {visit.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="font-mono text-sm leading-[1.65]">0{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ContactActions />
            </div>

            <dl className="mt-10 space-y-4 border-t pt-8 text-sm">
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="text-accent underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Based in</dt>
                <dd className="mt-1">{site.location}</dd>
              </div>
            </dl>
          </div>

          {site.formEndpoint ? (
            <div className="animate-rise [--rise-delay:100ms]">
              <ContactForm />
            </div>
          ) : null}
        </div>
      </Section>
    </main>
  );
}
