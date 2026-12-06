import Link from "next/link";

import { Reveal } from "@/components/primitives";
import { getService, work } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Demo and pilot cards. Every card carries its label, so nothing reads as a
 * delivered client project.
 */
export function WorkList({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-px border bg-border md:grid-cols-3", className)}>
      {work.map((item, index) => {
        const service = getService(item.service);
        return (
          <Reveal as="li" key={item.title} delay={index * 0.06} className="bg-background">
            <article className="flex h-full flex-col p-6 md:p-8">
              <p
                className={cn(
                  "inline-flex w-fit items-center gap-2 rounded-sm border px-2 py-1 font-mono text-xs tracking-[0.08em] uppercase",
                  item.label === "Pilot in progress" ? "text-accent" : "text-muted-foreground",
                )}
              >
                {item.label}
              </p>
              <h3 className="mt-6 text-xl font-medium">{item.title}</h3>
              <p className="mt-3 text-muted-foreground">{item.body}</p>
              {service ? (
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-auto pt-8 font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase hover:text-foreground"
                >
                  {service.subtitle}
                </Link>
              ) : null}
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
