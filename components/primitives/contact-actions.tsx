import { MessageCircle, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { phoneHref, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * WhatsApp and Call buttons. Each one only renders once its number is set in
 * lib/site.ts, so the site never links to a placeholder.
 */
export function ContactActions({ className, call = true }: { className?: string; call?: boolean }) {
  if (!whatsappHref && !(call && phoneHref)) return null;
  return (
    <>
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "secondary" }), className)}
        >
          <MessageCircle aria-hidden="true" strokeWidth={1.5} className="size-4" />
          Message on WhatsApp
        </a>
      ) : null}
      {call && phoneHref ? (
        <a href={phoneHref} className={cn(buttonVariants({ variant: "ghost" }), className)}>
          <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" />
          Call us
        </a>
      ) : null}
    </>
  );
}
