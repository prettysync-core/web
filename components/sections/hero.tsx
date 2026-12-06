import { Container, ContactActions, ProofStrip } from "@/components/primitives";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-16 md:pt-32">
      <Container>
        <div className="max-w-[56rem] animate-rise">
          <h1
            id="hero-heading"
            className="text-[2.5rem] leading-[1.05] font-medium sm:text-6xl md:text-7xl"
          >
            We build the software your business is missing.
          </h1>
        </div>
        <div className="animate-rise [--rise-delay:100ms]">
          <p className="mt-6 max-w-[56ch] text-lg text-muted-foreground md:mt-8 md:text-xl">
            Systems, websites, voice assistants and camera monitoring for businesses in Sri Lanka.
            We start by finding the problem on your floor, not in a brochure.
          </p>
        </div>
        <div className="animate-rise [--rise-delay:160ms]">
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.auditHref}>Book a free process audit</ButtonLink>
            <ContactActions call={false} />
          </div>
        </div>
      </Container>
      <Container className="mt-16 md:mt-24">
        <ProofStrip />
      </Container>
    </section>
  );
}
