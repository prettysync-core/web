import { DoorClosed, HardHat, Package, ScanLine } from "lucide-react";

import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { useCases, type UseCase, type UseCaseStatus } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons = {
  package: Package,
  "scan-line": ScanLine,
  "hard-hat": HardHat,
  "door-closed": DoorClosed,
};

const statusClass: Record<UseCaseStatus, string> = {
  "Pilot in progress": "border-accent/50 text-accent",
  "Demo build": "border-border-strong text-foreground",
  "In development": "border-border text-muted-foreground",
};

function StatusLabel({ status }: { status: UseCaseStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.6875rem] tracking-[0.1em] uppercase",
        statusClass[status],
      )}
    >
      {status}
    </span>
  );
}

function UseCaseItem({ item, index }: { item: UseCase; index: number }) {
  const Icon = icons[item.icon];
  return (
    <Reveal
      as="li"
      delay={index * 0.05}
      className="flex flex-col gap-5 border-b py-10 md:flex-row md:gap-10 md:py-12"
    >
      <Icon className="size-6 shrink-0 text-muted-foreground" strokeWidth={1.25} aria-hidden />
      <div className="max-w-[60ch]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <h3 className="text-xl font-medium md:text-2xl">{item.title}</h3>
          <StatusLabel status={item.status} />
        </div>
        <p className="mt-3 text-muted-foreground">{item.body}</p>
      </div>
    </Reveal>
  );
}

export function UseCases() {
  return (
    <Section id="use-cases" aria-labelledby="use-cases-heading" className="scroll-mt-24">
      <SectionHeading
        id="use-cases-heading"
        eyebrow="Use cases"
        title="What we can detect, and what we cannot yet."
        intro="Each label below is accurate. A detector marked in development is one we believe can be built, not one you can buy today."
      />
      <ul className="mt-14 border-t md:mt-20">
        {useCases.map((item, index) => (
          <UseCaseItem key={item.title} item={item} index={index} />
        ))}
      </ul>
    </Section>
  );
}
