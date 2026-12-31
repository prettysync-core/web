import Link from "next/link";

import { Container } from "@/components/primitives";
import { phoneHref, site, whatsappHref } from "@/lib/site";

import { Wordmark } from "./wordmark";

const linkClass = "text-muted-foreground hover:text-foreground";

const siteLinks = [
  ...site.nav,
  { label: "Capabilities", href: "/capabilities" },
  { label: site.ctaLabel, href: site.ctaHref },
];

export function SiteFooter() {
  // The site is a static export, so the year is fixed at build time and updates on each deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t pb-14 md:pb-0">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[38ch] text-sm text-muted-foreground">
              Purpose trained computer vision that runs on the cameras you already own, on a device
              at your site.
            </p>
          </div>

          <nav aria-labelledby="footer-site">
            <h2 id="footer-site" className="text-sm font-medium">
              Site
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {siteLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-medium">Contact</h2>
            <address className="mt-4 space-y-3 text-sm text-muted-foreground not-italic">
              {whatsappHref ? (
                <p>
                  <a
                    href={whatsappHref}
                    className={linkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </p>
              ) : null}
              {phoneHref ? (
                <p>
                  <a href={phoneHref} className={linkClass}>
                    {site.phone}
                  </a>
                </p>
              ) : null}
              <p>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </p>
              {site.streetAddress ? <p>{site.streetAddress}</p> : null}
              <p>
                {site.city}, {site.country}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t pt-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            &copy; {year} {site.name}.
            {site.registration ? ` Registered business, ${site.registration}.` : null}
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
