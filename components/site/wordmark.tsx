import Link from "next/link";

import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Prettysync home"
      className={cn(
        "text-[22px] leading-none font-semibold tracking-[-0.03em] text-foreground md:text-[26px]",
        className,
      )}
    >
      <span className="text-accent">Pretty</span>sync
    </Link>
  );
}
