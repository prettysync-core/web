import { ContactForm } from "@/components/contact/contact-form";
import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { site } from "@/lib/site";

export function ContactCta() {
  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Tell us what is going wrong on site."
            intro="We reply within two working days."
          />
          <Reveal>
            <p className="mt-6 text-muted-foreground">
              Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="text-accent underline">
                {site.email}
              </a>
              .
            </p>
          </Reveal>
        </div>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
