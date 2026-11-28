import { cn } from "@/lib/utils";

import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
};

/** Eyebrow, h2 and optional intro paragraph used at the top of each section. */
export function SectionHeading({ id, eyebrow, title, intro, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-[40rem]", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-5 text-3xl font-medium sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-lg text-muted-foreground">{intro}</p> : null}
    </Reveal>
  );
}
