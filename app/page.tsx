import { ContactCta } from "@/components/sections/contact-cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Services } from "@/components/sections/services";
import { Technology } from "@/components/sections/technology";
import { JsonLd } from "@/components/site/json-ld";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <JsonLd />
      <Hero />
      <Services />
      <HowWeWork />
      <Technology />
      <Faq />
      <ContactCta />
    </main>
  );
}
