import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = React.ComponentProps<"section"> & {
  /** Draw a hairline above the section. */
  divider?: boolean;
  containerClassName?: string;
};

/**
 * Page section with the shared vertical rhythm: 96px on phones, 140px on
 * desktop. Wraps its children in a Container.
 */
export function Section({
  className,
  containerClassName,
  divider = true,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-24 md:py-[140px]", divider && "border-t", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
