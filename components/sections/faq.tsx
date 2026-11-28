import { Reveal, Section, SectionHeading } from "@/components/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// TODO: Prettysync to confirm each answer before launch.
const faqs = [
  {
    q: "Do we need new cameras?",
    a: "Usually not. We start with the cameras you already have. If one is placed badly or the image is too poor for the job, the site survey will tell you before you spend anything.",
  },
  {
    q: "What happens when the internet goes down?",
    a: "The system keeps working. Models run on site, so detection and recording carry on. Alerts that need the internet are queued and sent when the connection returns.",
  },
  {
    q: "Where is footage stored?",
    a: "On site, on hardware at your premises. Footage does not leave the site unless you ask for it to.",
  },
  {
    q: "How long does a pilot take?",
    a: "One month, on one camera and one problem. The survey before it usually takes a single visit.",
  },
  {
    q: "What does it cost to start?",
    a: "It depends on the site, so we price the pilot after the survey. Talk to us and we will give you a clear number before any work starts.",
  },
  {
    q: "Do you work outside Sri Lanka?",
    a: "Our team is in Colombo and our first deployments are here. We are open to projects elsewhere. Tell us about yours.",
  },
];

export function Faq() {
  return (
    <Section id="faq" aria-labelledby="faq-heading">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <SectionHeading id="faq-heading" eyebrow="FAQ" title="Common questions" />
        <Reveal>
          <Accordion type="single" collapsible className="border-t">
            {faqs.map((item, index) => (
              <AccordionItem key={item.q} value={`item-${index}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  );
}
