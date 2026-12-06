import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { phoneHref, site, whatsappHref } from "@/lib/site";

const itemClass =
  "flex h-14 flex-1 items-center justify-center gap-2 text-sm font-medium text-foreground";

/**
 * Sticky bottom bar on phones: WhatsApp and Call, two taps from a person.
 * Until those numbers are set it offers the audit booking instead.
 */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="flex divide-x divide-border">
        {whatsappHref ? (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={itemClass}>
            <MessageCircle aria-hidden="true" strokeWidth={1.5} className="size-5 text-accent" />
            WhatsApp
          </a>
        ) : null}
        {phoneHref ? (
          <a href={phoneHref} className={itemClass}>
            <Phone aria-hidden="true" strokeWidth={1.5} className="size-5 text-accent" />
            Call
          </a>
        ) : null}
        {!whatsappHref && !phoneHref ? (
          <Link href={site.auditHref} className={itemClass}>
            <CalendarCheck aria-hidden="true" strokeWidth={1.5} className="size-5 text-accent" />
            Book a free audit
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
