import Link from "next/link";

import { Container } from "@/components/primitives";
import { industries, services } from "@/lib/content";
import { phoneHref, site, whatsappHref } from "@/lib/site";

import { Wordmark } from "./wordmark";

const linkClass = "text-muted-foreground hover:text-foreground";

export function SiteFooter() {
  // The site is a static export, so the year is fixed at build time and updates on each deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t pb-14 md:pb-0">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[34ch] text-sm text-muted-foreground">
              We build the software a business is missing, starting with a free half day on your
              floor.
            </p>
            <address className="mt-6 space-y-2 text-sm text-muted-foreground not-italic">
              {site.streetAddress ? <p>{site.streetAddress}</p> : null}
              <p>
                {site.city}, {site.country}
              </p>
              {phoneHref ? (
                <p>
                  <a href={phoneHref} className={linkClass}>
                    {site.phone}
                  </a>
                </p>
              ) : null}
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
              <p>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </p>
            </address>
          </div>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="text-sm font-medium">
              Services
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={linkClass}>
                    {service.subtitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-industries">
            <h2 id="footer-industries" className="text-sm font-medium">
              Industries
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link href={industry.href} className={linkClass}>
                    {industry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="text-sm font-medium">
              Company
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { label: "Work", href: "/work" },
                { label: "How we work", href: "/process" },
                { label: "Pricing", href: "/pricing" },
                { label: "About", href: "/about" },
                { label: "Book a free audit", href: site.auditHref },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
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
