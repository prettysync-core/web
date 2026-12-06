import { proof } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Four short facts in mono type with hairline dividers. Only true facts. */
export function ProofStrip({ className }: { className?: string }) {
  return (
    <ul
      aria-label="About Prettysync"
      className={cn(
        "grid grid-cols-2 border-y md:grid-cols-4 [&>li]:border-border",
        "md:[&>li]:border-r md:[&>li:last-child]:border-r-0 [&>li:nth-child(odd)]:border-r",
        "md:[&>li]:border-b-0 [&>li:nth-child(-n+2)]:border-b",
        className,
      )}
    >
      {proof.map((item) => (
        <li
          key={item}
          className="px-4 py-5 font-mono text-xs leading-relaxed tracking-[0.06em] text-muted-foreground uppercase md:px-6"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
