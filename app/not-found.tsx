import { Container } from "@/components/primitives";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Container className="flex min-h-[60vh] flex-col justify-center py-24">
        <div className="max-w-[44rem]">
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
            404
          </p>
          <h1 className="mt-6 text-4xl font-medium sm:text-5xl">This page is not here.</h1>
          <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">
            It may have moved when we reorganised the site. The homepage explains what we build and
            how a pilot runs, and everything else we do is listed on the capabilities page.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/">Go to the homepage</ButtonLink>
            <ButtonLink href="/capabilities" variant="secondary">
              See all capabilities
            </ButtonLink>
            <ButtonLink href={site.ctaHref} variant="ghost">
              {site.ctaLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </main>
  );
}
