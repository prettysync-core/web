import { ContactCta } from "@/components/sections/contact-cta";
import { Credibility } from "@/components/sections/credibility";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Pilot } from "@/components/sections/pilot";
import { Services } from "@/components/sections/services";
import { Technology } from "@/components/sections/technology";
import { JsonLd } from "@/components/site/json-ld";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <JsonLd />
      <Hero />
      <Credibility />
      <Services />
      <HowWeWork />
      <Pilot />
      <Technology />
      <Faq />
      <ContactCta />
    </main>
  );
}
