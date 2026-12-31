import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { StepIllustration } from "@/components/primitives/step-illustration";
import { cn } from "@/lib/utils";
import { howItWorks } from "@/lib/content";

export function HowItWorks() {
  return (
    <Section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24">
      <SectionHeading
        id="how-heading"
        eyebrow="How it works"
        title="Four steps, and we can stop at the second one."
        intro="Most of this work is deciding whether the problem can be taught to a model at all. We would rather find that out in week one than bill you for a year of finding out."
      />
      <ol className="mt-14 border-t md:mt-20">
        {howItWorks.map((step, index) => (
          <Reveal
            as="li"
            key={step.number}
            delay={index * 0.05}
            className={cn(
              "grid gap-5 border-b py-10 md:grid-cols-[5rem_6rem_1fr] md:gap-10 md:py-14",
              step.emphasis && "bg-muted/40",
            )}
          >
            <p className="font-mono text-sm text-muted-foreground">{step.number}</p>
            <div className={cn("text-muted-foreground", step.emphasis && "text-foreground")}>
              <StepIllustration step={step.number} />
            </div>
            <div className={cn("max-w-[56ch]", step.emphasis && "md:max-w-[62ch]")}>
              <h3
                className={cn(
                  "text-xl font-medium md:text-2xl",
                  step.emphasis && "md:text-3xl",
                )}
              >
                {step.title}
              </h3>
              <p
                className={cn(
                  "mt-3 text-muted-foreground",
                  step.emphasis && "md:mt-4 md:text-lg",
                )}
              >
                {step.body}
              </p>
              {step.emphasis ? (
                <p className="mt-4 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  The step most suppliers skip
                </p>
              ) : null}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
