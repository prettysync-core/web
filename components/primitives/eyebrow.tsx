import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"p">;

/** Small monospaced label that sits above a section heading. */
export function Eyebrow({ className, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "font-mono text-xs leading-none tracking-[0.14em] text-muted-foreground uppercase",
        className,
      )}
      {...props}
    />
  );
}
