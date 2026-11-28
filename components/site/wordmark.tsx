import Link from "next/link";

import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("text-[17px] font-semibold tracking-[-0.02em] text-foreground", className)}
    >
      Prettysync
    </Link>
  );
}
