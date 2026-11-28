import { services, site } from "@/lib/site";

/** Organization and Service structured data for search engines. */
export function JsonLd() {
  const organizationId = `${site.url}/#organization`;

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
        description: site.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Colombo",
          addressCountry: "LK",
        },
      },
      ...services.map((service) => ({
        "@type": "Service",
        name: service.title,
        description: service.body,
        provider: { "@id": organizationId },
        areaServed: { "@type": "Country", name: "Sri Lanka" },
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
