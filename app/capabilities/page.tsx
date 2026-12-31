import { CtaBlock, Container, PageHeader, Reveal } from "@/components/primitives";
import { capabilities } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Capabilities",
  description:
    "Besides computer vision, Prettysync builds custom business software, voice and chat assistants, automation, private AI, websites and monthly support for businesses in Sri Lanka.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow="Capabilities"
        title="The rest of what we build."
        intro="Computer vision is what we lead with, because it is where we are strongest and where the problem is usually worth the most. It is not everything we do. If you need one of the following, ask."
      />
      <Container>
        <ul className="border-t">
          {capabilities.map((capability, index) => (
            <Reveal
              as="li"
              key={capability.title}
              delay={index * 0.04}
              className="grid gap-3 border-b py-9 md:grid-cols-[18rem_1fr] md:gap-10 md:py-11"
            >
              <h2 className="text-xl font-medium md:text-2xl">{capability.title}</h2>
              <p className="max-w-[68ch] text-muted-foreground">{capability.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
      <CtaBlock
        title="Not sure which of these you need?"
        body="That is what the site visit is for. We look at how the work moves through your business and tell you which problem is worth solving first, even when the answer is not a camera."
      />
    </main>
  );
}
