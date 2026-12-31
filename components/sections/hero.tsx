import { ContactActions, Container } from "@/components/primitives";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-16 pb-20 md:pt-32 md:pb-32">
      <Container>
        <div className="max-w-[56rem] animate-rise">
          <h1
            id="hero-heading"
            className="text-[2.5rem] leading-[1.05] font-medium sm:text-6xl md:text-7xl"
          >
            The cameras are already there. We teach them what to look for.
          </h1>
        </div>
        <div className="animate-rise [--rise-delay:100ms]">
          <p className="mt-6 max-w-[56ch] text-lg text-muted-foreground md:mt-8 md:text-xl">
            We train a model for one costly problem at a time and run it on a device at your site.
            Inference happens on the premises, so your footage never leaves the building.
          </p>
        </div>
        <div className="animate-rise [--rise-delay:160ms]">
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.ctaHref}>{site.ctaLabel}</ButtonLink>
            <ButtonLink href="/#how-it-works" variant="secondary">
              See how it works
            </ButtonLink>
          </div>
          <div className="mt-6">
            <ContactActions call={false} />
          </div>
        </div>
      </Container>
    </section>
  );
}
