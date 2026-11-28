import { Fragment } from "react";

import { Container } from "@/components/primitives";
import { ButtonLink } from "@/components/ui/button";

import { HeroBackground } from "./hero-background";
import { HeroPrompt } from "./hero-prompt";

const headline = "Real time AI on the cameras you already have.";

export function Hero() {
  const words = headline.split(" ");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate pt-20 pb-24 md:pt-36 md:pb-[140px]"
    >
      <HeroBackground />
      <Container>
        <h1
          id="hero-heading"
          className="max-w-[15ch] text-[2.5rem] leading-[1.08] font-medium sm:text-6xl md:text-7xl lg:text-[5.25rem]"
        >
          <span className="sr-only">{headline}</span>
          {words.map((word, index) => (
            <Fragment key={index}>
              <span
                aria-hidden="true"
                className="hero-word inline-block overflow-hidden pb-[0.08em] align-top"
                style={{ "--word-delay": `${index * 70}ms` } as React.CSSProperties}
              >
                <span>{word}</span>
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <div className="animate-rise [--rise-delay:500ms]">
          <p className="mt-6 max-w-[52ch] text-lg text-muted-foreground md:mt-8 md:text-xl">
            We turn existing CCTV into live alerts and records. It runs on site, and it keeps
            working when the internet or the power drops.
          </p>
        </div>
        <div className="animate-rise [--rise-delay:600ms]">
          <HeroPrompt />
        </div>
        <div className="animate-rise [--rise-delay:700ms]">
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
