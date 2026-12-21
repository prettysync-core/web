/**
 * Company facts used by the header, footer, metadata and JSON-LD. Every value
 * here is shown on the live site, so only put in what is true and confirmed.
 */
export const site = {
  name: "Prettysync",
  // Production domain. The deploy workflow also sets NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://prettysync.cv",
  title: "Prettysync, software for the work your business still does by hand",
  description:
    "Prettysync engineers the solution to your business problem: internal systems, websites, automation, camera based monitoring and voice and chat assistants. Colombo based. We start with a free half day on your floor.",
  email: "pramudithaheshan8@gmail.com",
  city: "Colombo",
  country: "Sri Lanka",
  location: "Colombo, Sri Lanka",
  /** Street address for the footer and LocalBusiness data. TODO: add it. */
  streetAddress: null as string | null,
  /**
   * Phone number in international format, for example "+94771234567".
   * The Call buttons stay hidden while this is null.
   */
  phone: "+94710691571" as string | null,
  /**
   * WhatsApp number in international format without "+", for example
   * "94771234567". The WhatsApp buttons stay hidden while this is null.
   */
  whatsapp: "94710691571" as string | null,
  /** Business registration number for the footer. TODO: add it, or leave null to omit. */
  registration: null as string | null,
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/#industries" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/pricing" },
  ],
  auditHref: "/contact",
  // The contact form is hidden while this is empty. To bring it back, create a
  // form at formspree.io and paste its endpoint, e.g. "https://formspree.io/f/abcd1234".
  formEndpoint: "",
};

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Prettysync, I would like to book a free process audit.")}`
  : null;

export const phoneHref = site.phone ? `tel:${site.phone}` : null;
