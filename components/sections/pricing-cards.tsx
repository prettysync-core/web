import { Check } from "lucide-react";

import { Reveal } from "@/components/primitives";
import { pricing } from "@/lib/content";
import { cn } from "@/lib/utils";

/** The three bands. A band without a confirmed figure says so plainly. */
export function PricingCards({
  detailed = false,
  className,
}: {
  detailed?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-px border bg-border md:grid-cols-3", className)}>
      {pricing.map((band, index) => (
        <Reveal as="li" key={band.name} delay={index * 0.06} className="bg-background">
          <div className="flex h-full flex-col p-6 md:p-8">
            <h3 className="text-xl font-medium">{band.name}</h3>
            {band.from ? (
              <>
                <p className="mt-6 font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                  From
                </p>
                <p className="mt-2 text-2xl font-medium md:text-3xl">
                  {band.from}
                  {band.unit ? (
                    <span className="text-base font-normal text-muted-foreground">
                      {" "}
                      {band.unit}
                    </span>
                  ) : null}
                </p>
              </>
            ) : (
              <p className="mt-6 text-lg">Price confirmed after the free audit</p>
            )}
            <p className="mt-2 font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
              {band.timeline}
            </p>
            <p className="mt-6 text-muted-foreground">{band.body}</p>
            {detailed ? (
              <ul className="mt-6 space-y-3 border-t pt-6 text-sm">
                {band.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="mt-0.5 size-4 shrink-0 text-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
