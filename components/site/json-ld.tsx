import { services } from "@/lib/content";
import { site } from "@/lib/site";

/** Organization, LocalBusiness and Service structured data for search engines. */
export function JsonLd() {
  const organizationId = `${site.url}/#organization`;
  const address = {
    "@type": "PostalAddress",
    ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
    addressLocality: site.city,
    addressCountry: "LK",
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        email: site.email,
        ...(site.phone ? { telephone: site.phone } : {}),
        description: site.description,
        address,
      },
      {
        "@type": "LocalBusiness",
        "@id": `${site.url}/#localbusiness`,
        name: site.name,
        url: site.url,
        image: `${site.url}/opengraph-image.png`,
        email: site.email,
        ...(site.phone ? { telephone: site.phone } : {}),
        description: site.description,
        address,
        areaServed: { "@type": "Country", name: site.country },
        parentOrganization: { "@id": organizationId },
      },
      ...services.map((service) => ({
        "@type": "Service",
        "@id": `${site.url}/services/${service.slug}#service`,
        name: service.subtitle,
        alternateName: service.headline,
        description: service.summary,
        url: `${site.url}/services/${service.slug}`,
        provider: { "@id": organizationId },
        areaServed: { "@type": "Country", name: site.country },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
