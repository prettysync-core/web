/** Shared site content used by the header, footer, metadata and JSON-LD. */
export const site = {
  name: "Prettysync",
  // TODO: confirm the production domain. Override with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prettysync.com",
  title: "Prettysync, real time AI for live video and audio",
  description:
    "Prettysync builds real time computer vision on the cameras you already have. It runs on site, in Colombo and beyond, and keeps working when the internet or the power drops.",
  email: "hello@prettysync.com", // TODO: confirm the public contact address
  location: "Colombo, Sri Lanka",
  // TODO: create a form at formspree.io and paste its endpoint here.
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
  nav: [
    { label: "Services", href: "/#services" },
    { label: "How we work", href: "/#how-we-work" },
    { label: "Technology", href: "/#technology" },
    { label: "FAQ", href: "/#faq" },
  ],
} as const;

/** The four services, shared by the Services section and the JSON-LD. */
export const services = [
  {
    title: "Live video intelligence",
    body: "Real time detection, tracking and alerting on existing camera streams. Events reach a phone in seconds.",
  },
  {
    title: "Access and inventory control",
    body: "Know who entered, what was taken and when. Nobody has to fill in a form.",
  },
  {
    title: "Edge and offline deployment",
    body: "Models run on site. The system keeps working through power cuts and dropped connections.",
  },
  {
    title: "Voice interfaces for the field",
    body: "Hands free data capture for people working with tools and dust. No spare hand is needed for a screen.",
  },
] as const;
