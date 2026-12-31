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

/** The site visit offer. Every page ends with this block. */
export function CtaBlock({
  title = "Book a site visit",
  body = "Half a day at your site. We look at the cameras you already have and the problem you want solved, and we tell you whether a model can be taught to catch it. The visit and the written assessment cost nothing, whether or not you go ahead.",
}: CtaBlockProps) {
  return (
    <Section aria-labelledby="cta-heading">
      <Reveal className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-16">
        <div>
          <Eyebrow>Free, no obligation</Eyebrow>
          <h2 id="cta-heading" className="mt-5 text-3xl font-medium sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg text-muted-foreground">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
          <ButtonLink href={site.ctaHref}>{site.ctaLabel}</ButtonLink>
          <ContactActions />
        </div>
      </Reveal>
    </Section>
  );
}
