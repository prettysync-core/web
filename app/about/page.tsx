import type { Metadata } from "next";
import Image from "next/image";

import {
  CtaBlock,
  PageHeader,
  ProofStrip,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { team } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Prettysync is three engineers in Colombo. We build software for businesses that still run on paper, and we start by visiting their floor.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow="About"
        title="Three engineers in Colombo."
        intro="We build the software a business is missing. We start by going to the floor and finding the problem, not by selling a product from a brochure."
      />

      <Section aria-label="Facts" className="py-0 md:py-0" divider={false}>
        <ProofStrip />
      </Section>

      <Section aria-labelledby="about-why">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <SectionHeading
            id="about-why"
            eyebrow="Why we work this way"
            title="Most owners have been let down before."
          />
          <Reveal className="space-y-5 text-lg text-muted-foreground md:pt-10">
            <p>
              Many business owners have paid a developer who disappeared, or bought a system nobody
              used. So we do it the other way round: we look first, build one small thing, and only
              grow it once it has paid for itself.
            </p>
            <p>
              We are engineering led. We build real time voice agents on LiveKit, train and fine
              tune our own models, and deploy on site, including places with poor connectivity and
              unreliable power.
            </p>
          </Reveal>
        </div>
      </Section>

      {team.length > 0 ? (
        <Section aria-labelledby="about-team">
          <SectionHeading
            id="about-team"
            eyebrow="Founders"
            title="The people you will work with."
          />
          <ul className="mt-14 grid gap-10 sm:grid-cols-3 md:mt-20">
            {team.map((person, index) => (
              <Reveal as="li" key={person.name} delay={index * 0.06}>
                {person.photo ? (
                  <div className="relative aspect-[4/5] overflow-hidden border bg-muted">
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <h3 className="mt-5 text-lg font-medium">{person.name}</h3>
                <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
                  {person.role}
                </p>
              </Reveal>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBlock />
    </main>
  );
}
