import { Container, Eyebrow } from "@/components/primitives";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-20 pb-24 md:pt-36 md:pb-[140px]">
      <Container>
        <div className="animate-rise">
          <Eyebrow>Computer vision, Colombo</Eyebrow>
        </div>
        <div className="animate-rise [--rise-delay:60ms]">
          <h1
            id="hero-heading"
            className="mt-6 max-w-[15ch] text-[2.5rem] leading-[1.04] font-medium sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          >
            Real time AI on the cameras you already have.
          </h1>
        </div>
        <div className="animate-rise [--rise-delay:120ms]">
          <p className="mt-6 max-w-[52ch] text-lg text-muted-foreground md:mt-8 md:text-xl">
            We turn existing CCTV into live alerts and records. It runs on site, and it keeps
            working when the internet or the power drops.
          </p>
        </div>
        <div className="animate-rise [--rise-delay:180ms]">
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Talk to us</ButtonLink>
            <ButtonLink href="/#how-we-work" variant="secondary">
              See how it works
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
