/** Shared site content used by the header, footer and metadata. */
export const site = {
  name: "Prettysync",
  email: "hello@prettysync.com", // TODO: confirm the public contact address
  location: "Colombo, Sri Lanka",
  nav: [
    { label: "Services", href: "/#services" },
    { label: "How we work", href: "/#how-we-work" },
    { label: "Pilot", href: "/#pilot" },
    { label: "FAQ", href: "/#faq" },
  ],
} as const;
