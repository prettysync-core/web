import { CtaBlock } from "@/components/primitives";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Pilot } from "@/components/sections/pilot";
import { Problems } from "@/components/sections/problems";
import { UseCases } from "@/components/sections/use-cases";
import { WhyOnSite } from "@/components/sections/why-on-site";
import { JsonLd } from "@/components/site/json-ld";

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <JsonLd />
      <Hero />
      <Problems />
      <HowItWorks />
      <UseCases />
      <WhyOnSite />
      <Pilot />
      <Faq />
      <CtaBlock />
    </main>
  );
}
