import { CtaBlock } from "@/components/primitives";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { PricingTeaser } from "@/components/sections/pricing-teaser";
import { Problems } from "@/components/sections/problems";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Steps } from "@/components/sections/steps";
import { Work } from "@/components/sections/work";
import { JsonLd } from "@/components/site/json-ld";

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <JsonLd />
      <Hero />
      <Problems />
      <ServicesGrid />
      <Industries />
      <Work />
      <Steps />
      <PricingTeaser />
      <CtaBlock />
    </main>
  );
}
