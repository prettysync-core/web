import { Reveal, Section, SectionHeading } from "@/components/primitives";

import Image from "next/image";

// Imported rather than referenced by URL, so Next adds the GitHub Pages
// base path (/web) to them. A plain "/how-we-work/..." string would 404 there.
import deployImage from "@/public/how-we-work/deploy.jpg";
import pilotImage from "@/public/how-we-work/pilot.jpg";
import surveyImage from "@/public/how-we-work/survey.jpg";

const steps = [
  {
    number: "01",
    title: "Survey",
    body: "We visit the site, look at the cameras and the workflow, and measure what is actually going wrong.",
    image: surveyImage,
    alt: "A technician checking an existing CCTV camera in a workshop",
  },
  {
    number: "02",
    title: "Pilot",
    body: "One camera, one problem, one month. You see real numbers before you commit.",
    image: pilotImage,
    alt: "A camera view of a parts store with a person marked by a detection box",
  },
  {
    number: "03",
    title: "Deploy",
    body: "We install, train your team and stay responsible for the false alarm rate.",
    image: deployImage,
    alt: "A compact edge computer installed in a rack on site",
  },
];

export function HowWeWork() {
  return (
    <Section id="how-we-work" aria-labelledby="how-heading">
      <SectionHeading
        id="how-heading"
        eyebrow="How we work"
        title="Small first, then everywhere it works"
      />
      <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-0 md:divide-x">
        {steps.map(({ number, title, body, image, alt }, index) => (
          <Reveal
            as="li"
            key={number}
            delay={index * 0.08}
            className="md:px-8 md:first:pl-0 md:last:pr-0"
          >
            <div className="relative h-52 overflow-hidden border bg-muted">
              <Image
                src={image}
                alt={alt}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 340px, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-8 font-mono text-sm text-muted-foreground">{number}</p>
            <h3 className="mt-2 text-xl font-medium">{title}</h3>
            <p className="mt-3 max-w-[36ch] text-muted-foreground">{body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
