import { Reveal, Section, SectionHeading } from "@/components/primitives";

const points = [
  {
    title: "Footage does not leave the building",
    body: "Frames are processed on a device in your rack or next to your recorder. We never receive your video, which removes the question of what we might do with it.",
  },
  {
    title: "No per frame cloud bill",
    body: "Streaming video to a cloud service costs money on every frame, forever. An edge device is bought once. That is the difference between a system you keep and one you switch off after the trial.",
  },
  {
    title: "It survives the things that happen here",
    body: "Power cuts and dropped connections are normal, not exceptions. Detection continues through both, and alerts queue and arrive once the line is back.",
  },
  {
    title: "It works with the cameras you have",
    body: "We connect over RTSP and ONVIF, which covers most mixed brand and legacy installations. We do not ask you to replace a working system to suit our software.",
  },
];

export function WhyOnSite() {
  return (
    <Section aria-labelledby="why-on-site-heading">
      <SectionHeading
        id="why-on-site-heading"
        eyebrow="Why on site"
        title="The model runs where the cameras are."
        intro="Running inference at the edge is not a technical preference. It decides what the system costs, whether it keeps working, and who can see your footage."
      />
      <div className="mt-14 grid gap-px border bg-border sm:grid-cols-2 md:mt-20">
        {points.map((point, index) => (
          <Reveal key={point.title} delay={index * 0.05} className="bg-background p-8 md:p-10">
            <h3 className="text-lg font-medium md:text-xl">{point.title}</h3>
            <p className="mt-3 text-muted-foreground">{point.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
