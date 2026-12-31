import { useCases } from "@/lib/content";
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
      {
        "@type": "Service",
        "@id": `${site.url}/#computer-vision`,
        name: "Computer vision on existing cameras",
        description:
          "Purpose trained computer vision models deployed on an edge device at the customer's site, using the cameras already installed. Inference runs on the premises.",
        url: site.url,
        provider: { "@id": organizationId },
        areaServed: { "@type": "Country", name: site.country },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Detection use cases",
          itemListElement: useCases.map((useCase) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: useCase.title },
          })),
        },
      },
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
