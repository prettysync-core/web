import { Boxes, Cctv, Mic, WifiOff, type LucideIcon } from "lucide-react";

import { Reveal, Section, SectionHeading } from "@/components/primitives";

const services: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Live video intelligence",
    body: "Real time detection, tracking and alerting on existing camera streams. Events reach a phone in seconds.",
    icon: Cctv,
  },
  {
    title: "Access and inventory control",
    body: "Know who entered, what was taken and when. Nobody has to fill in a form.",
    icon: Boxes,
  },
  {
    title: "Edge and offline deployment",
    body: "Models run on site. The system keeps working through power cuts and dropped connections.",
    icon: WifiOff,
  },
  {
    title: "Voice interfaces for the field",
    body: "Hands free data capture for people working with tools and dust. No spare hand is needed for a screen.",
    icon: Mic,
  },
];

export function Services() {
  return (
    <Section id="services" aria-labelledby="services-heading">
      <SectionHeading
        id="services-heading"
        eyebrow="Services"
        title="What we build"
        intro="Four things, built for sites where the network and the power are not guaranteed."
      />
      <ul className="mt-14 grid border-t sm:grid-cols-2 md:mt-20">
        {services.map(({ title, body, icon: Icon }, index) => (
          <Reveal
            as="li"
            key={title}
            delay={(index % 2) * 0.06}
            className="border-b py-10 sm:px-8 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0"
          >
            <Icon aria-hidden="true" strokeWidth={1.5} className="size-6 text-foreground" />
            <h3 className="mt-6 text-xl font-medium">{title}</h3>
            <p className="mt-3 max-w-[44ch] text-muted-foreground">{body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
