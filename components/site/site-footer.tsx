import Link from "next/link";

import { Container } from "@/components/primitives";
import { site } from "@/lib/site";

import { Wordmark } from "./wordmark";

export async function SiteFooter() {
  "use cache";
  // Cached, so the year is fixed when the site is built and updates on each deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[32ch] text-sm text-muted-foreground">
              Real time AI for live video and audio.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-3 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted-foreground hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <address className="space-y-3 text-sm text-muted-foreground not-italic">
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-foreground">
                {site.email}
              </a>
            </p>
            <p>{site.location}</p>
          </address>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t pt-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
