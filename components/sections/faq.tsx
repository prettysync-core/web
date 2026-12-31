import { Section, SectionHeading } from "@/components/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <Section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24">
      <SectionHeading
        id="faq-heading"
        eyebrow="FAQ"
        title="The questions we are actually asked."
      />
      <Accordion type="single" collapsible className="mt-12 border-t md:mt-16">
        {faqs.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
