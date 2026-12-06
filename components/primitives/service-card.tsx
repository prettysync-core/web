import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { Service } from "@/lib/content";
import { cn } from "@/lib/utils";

import { ServiceIcon } from "./service-icon";

/**
 * Result headline first, technology second. The whole card is one link, so
 * it is one tab stop.
 */
export function ServiceCard({ service, className }: { service: Service; className?: string }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group flex h-full flex-col bg-background p-6 transition-colors hover:bg-muted md:p-8",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <ServiceIcon
          name={service.icon}
          className={service.featured ? "text-accent" : "text-foreground"}
        />
        {service.featured ? (
          <span className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
            Our strongest line
          </span>
        ) : null}
      </div>
      <p className="mt-8 font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
        {service.subtitle}
      </p>
      <h3 className={cn("mt-3 font-medium", service.featured ? "text-2xl md:text-3xl" : "text-xl")}>
        {service.headline}
      </h3>
      <p className="mt-3 text-muted-foreground">{service.summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-foreground">
        See how it works
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-4 transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
