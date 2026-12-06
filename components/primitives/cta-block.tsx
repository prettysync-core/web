import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

import { ContactActions } from "./contact-actions";
import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";
import { Section } from "./section";

type CtaBlockProps = {
  title?: string;
  body?: string;
};

/** The free audit offer. Every page ends with this block. */
export function CtaBlock({
  title = "Book a free process audit",
  body = "We spend half a day at your place, map how work actually moves through it, and hand you a one page report of where you are losing time and money, whether or not you hire us.",
}: CtaBlockProps) {
  return (
    <Section aria-labelledby="audit-heading">
      <Reveal className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-16">
        <div>
          <Eyebrow>Free, no obligation</Eyebrow>
          <h2 id="audit-heading" className="mt-5 text-3xl font-medium sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
          <ButtonLink href={site.auditHref}>Book a free process audit</ButtonLink>
          <ContactActions />
        </div>
      </Reveal>
    </Section>
  );
}
