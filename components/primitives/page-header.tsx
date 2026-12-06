import { cn } from "@/lib/utils";

import { Container } from "./container";
import { Eyebrow } from "./eyebrow";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
  className?: string;
};

/** The top of an inner page: eyebrow, the page's only h1, and an intro. */
export function PageHeader({ eyebrow, title, intro, children, className }: PageHeaderProps) {
  return (
    <header className={cn("pt-16 pb-16 md:pt-28 md:pb-24", className)}>
      <Container>
        <div className="max-w-[48rem] animate-rise">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl font-medium sm:text-5xl md:text-6xl">{title}</h1>
          {intro ? (
            <p className="mt-6 max-w-[56ch] text-lg text-muted-foreground md:text-xl">{intro}</p>
          ) : null}
        </div>
        {children ? <div className="animate-rise [--rise-delay:120ms]">{children}</div> : null}
      </Container>
    </header>
  );
}
