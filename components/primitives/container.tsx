import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div">;

/** Caps content at the shared column width with responsive side padding. */
export function Container({ className, ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-content px-5 sm:px-8", className)} {...props} />;
}
