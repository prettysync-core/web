/**
 * Company facts used by the header, footer, metadata and JSON-LD. Every value
 * here is shown on the live site, so only put in what is true and confirmed.
 */
export const site = {
  name: "Prettysync",
  // TODO: confirm the production domain. Override with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prettysync.com",
  title: "Prettysync, software for the work your business still does by hand",
  description:
    "Prettysync engineers the solution to your business problem: internal systems, websites, automation, camera based monitoring and voice and chat assistants. Colombo based. We start with a free half day on your floor.",
  email: "hello@prettysync.com", // TODO: confirm the public contact address
  city: "Colombo",
  country: "Sri Lanka",
  location: "Colombo, Sri Lanka",
  /** Street address for the footer and LocalBusiness data. TODO: add it. */
  streetAddress: null as string | null,
  /**
   * Phone number in international format, for example "+94771234567".
   * TODO: fill in. The Call buttons stay hidden until this is set.
   */
  phone: null as string | null,
  /**
   * WhatsApp number in international format without "+", for example
   * "94771234567". TODO: fill in. The WhatsApp buttons stay hidden until set.
   */
  whatsapp: null as string | null,
  /** Business registration number for the footer. TODO: add it, or leave null to omit. */
  registration: null as string | null,
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/#industries" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/pricing" },
  ],
  auditHref: "/contact",
  // TODO: create a form at formspree.io and paste its endpoint here.
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Prettysync, I would like to book a free process audit.")}`
  : null;

export const phoneHref = site.phone ? `tel:${site.phone}` : null;
