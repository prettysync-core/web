import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ContactActions,
  CtaBlock,
  PageHeader,
  Reveal,
  Section,
  ServiceIcon,
} from "@/components/primitives";
import { ButtonLink } from "@/components/ui/button";
import { getService, services } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

/** Only the seven known services exist. Required by the static export. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.subtitle}: ${service.headline}`,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.indexOf(service);
  const next = services[(index + 1) % services.length];

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader eyebrow={service.subtitle} title={service.headline} intro={service.intro}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.auditHref}>Book a free process audit</ButtonLink>
          <ContactActions call={false} />
        </div>
      </PageHeader>

      <Section aria-labelledby="includes-heading">
        <div className="grid gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <h2 id="includes-heading" className="text-2xl font-medium md:text-3xl">
              What it covers
            </h2>
            <ul className="mt-8 space-y-4">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="mt-1 size-5 shrink-0 text-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-2xl font-medium md:text-3xl">A good fit if</h2>
            <ul className="mt-8 space-y-4 text-muted-foreground">
              {service.fitFor.map((item) => (
                <li key={item} className="border-b pb-4">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="build-heading">
        <Reveal className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          <ServiceIcon name={service.icon} className="text-accent" />
          <div>
            <h2
              id="build-heading"
              className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase"
            >
              How we build it
            </h2>
            <p className="mt-4 max-w-[60ch] text-xl md:text-2xl">{service.howWeBuild}</p>
          </div>
        </Reveal>
      </Section>

      <Section aria-label="Next service" className="py-12 md:py-16">
        <Link
          href={`/services/${next.slug}`}
          className="group flex items-center justify-between gap-6"
        >
          <span>
            <span className="block font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
              Next: {next.subtitle}
            </span>
            <span className="mt-2 block text-xl font-medium md:text-2xl">{next.headline}</span>
          </span>
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </Section>

      <CtaBlock />
    </main>
  );
}
