import type { Metadata } from "next";
import Link from "next/link";

import {
  ContactActions,
  CtaBlock,
  PageHeader,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Software for automobile service workshops",
  description:
    "Digital job cards, service history by number plate, service reminders on WhatsApp and a voice agent that takes bookings. Start with a free half day in your workshop.",
  path: "/industries/automobile-workshops",
});

/** The eight revenue leaks we look for on a workshop visit. */
const leaks = [
  {
    leak: "Lost job cards",
    seen: "A paper card goes missing, the work gets disputed, and the customer argues the bill.",
    build:
      "A digital job card: vehicle in, photos taken, work listed, mechanic assigned, status visible.",
  },
  {
    leak: "No service history",
    seen: "The same car comes back and nobody knows what was done last time.",
    build: "History by number plate, found in seconds.",
  },
  {
    leak: "No repeat reminders",
    seen: "The customer never comes back for the next service.",
    build: "An automatic WhatsApp or SMS reminder at the right mileage or month.",
  },
  {
    leak: "Missed booking calls",
    seen: "The phone rings while everyone is under a car, and the booking goes elsewhere.",
    build: "A voice agent answers, takes the booking and confirms it on WhatsApp.",
  },
  {
    leak: "Parts guesswork",
    seen: "A car sits on the lift waiting for a part nobody knew had run out.",
    build: "Stock levels, reorder alerts and a dead stock report.",
  },
  {
    leak: "Slow quotations",
    seen: "An estimate takes an hour, and the customer leaves to ask somewhere else.",
    build: "A quote in two minutes, with an approval link on WhatsApp.",
  },
  {
    leak: "Credit book chaos",
    seen: "Who owes what lives in one person's head and one notebook.",
    build: "Invoicing with payment and credit tracking.",
  },
  {
    leak: "No owner visibility",
    seen: "The owner cannot say which bay or mechanic makes money.",
    build: "A dashboard: revenue per bay, jobs per mechanic, average job time.",
  },
];

const firstModules = [
  {
    title: "Service reminders",
    body: "Every customer gets a WhatsApp or SMS when their next service is due. You can count the cars that come back.",
    href: "/services/ai-automation",
  },
  {
    title: "Voice booking agent",
    body: "The phone is answered every time, even when everyone is busy. You can count the bookings it took.",
    href: "/services/voice-and-chat-assistants",
  },
];

export default function AutomobileWorkshopsPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow="Automobile service workshops"
        title="Your workshop runs on paper, and paper loses money."
        intro="We build systems for service workshops, and we start with a free half day on your floor."
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.auditHref}>Book a free workshop audit</ButtonLink>
          <ContactActions call={false} />
        </div>
      </PageHeader>

      <Section aria-labelledby="leaks-heading">
        <SectionHeading
          id="leaks-heading"
          eyebrow="What we see"
          title="Eight places a workshop loses money."
          intro="These are the things we look for when we visit. Most workshops have three or four of them."
        />

        {/* Phones: one block per leak. */}
        <ol className="mt-12 border-t md:hidden">
          {leaks.map((item, index) => (
            <Reveal as="li" key={item.leak} className="border-b py-8">
              <p className="font-mono text-sm text-muted-foreground">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-medium">{item.leak}</h3>
              <p className="mt-4 font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                On the floor
              </p>
              <p className="mt-2 text-muted-foreground">{item.seen}</p>
              <p className="mt-4 font-mono text-xs tracking-[0.08em] text-accent uppercase">
                What we build
              </p>
              <p className="mt-2">{item.build}</p>
            </Reveal>
          ))}
        </ol>

        {/* Wider screens: a table. */}
        <Reveal className="mt-20 hidden md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Eight places a workshop loses money, what it looks like, and what we build
            </caption>
            <thead>
              <tr className="border-b font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                <th scope="col" className="w-[22%] py-4 pr-6 font-normal">
                  Leak
                </th>
                <th scope="col" className="w-[39%] py-4 pr-6 font-normal">
                  What it looks like on the floor
                </th>
                <th scope="col" className="py-4 font-normal">
                  What we build
                </th>
              </tr>
            </thead>
            <tbody>
              {leaks.map((item, index) => (
                <tr key={item.leak} className="border-b align-top">
                  <th scope="row" className="py-6 pr-6 font-medium">
                    <span className="mr-3 font-mono text-sm font-normal text-muted-foreground">
                      0{index + 1}
                    </span>
                    {item.leak}
                  </th>
                  <td className="py-6 pr-6 text-muted-foreground">{item.seen}</td>
                  <td className="py-6">{item.build}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Section>

      <Section aria-labelledby="pilot-heading">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <SectionHeading
            id="pilot-heading"
            eyebrow="Pilot in progress"
            title="Already running in a workshop."
          />
          <Reveal className="md:pt-10">
            <p className="text-lg text-muted-foreground">
              We have a deployment running with an automobile service workshop. It is a pilot in
              progress, not a finished project, and we are building it one module at a time. We are
              happy to tell you what has worked and what has not.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="offer-heading">
        <SectionHeading
          id="offer-heading"
          eyebrow="How we start"
          title="A free half day, then one module."
          intro="Not a full system. We pick the one leak that costs you most, build that at a small fixed price, and you decide what comes next once you have seen it work."
        />
        <ol className="mt-14 grid gap-px border bg-border md:mt-20 md:grid-cols-2">
          <Reveal as="li" className="bg-background p-6 md:p-8">
            <p className="font-mono text-sm text-muted-foreground">01</p>
            <h3 className="mt-4 text-xl font-medium">Free half day audit</h3>
            <p className="mt-3 text-muted-foreground">
              We follow one car from the gate to the customer driving away, and give you a one page
              report of where the money goes. It is yours whether or not you hire us.
            </p>
          </Reveal>
          <Reveal as="li" delay={0.06} className="bg-background p-6 md:p-8">
            <p className="font-mono text-sm text-muted-foreground">02</p>
            <h3 className="mt-4 text-xl font-medium">One module, as a paid pilot</h3>
            <p className="mt-3 text-muted-foreground">
              One problem, one fixed price, one date. If it does not earn its keep, you stop there.
            </p>
          </Reveal>
        </ol>

        <Reveal className="mt-16">
          <h3 className="text-sm font-medium">Where most workshops start</h3>
          <p className="mt-2 max-w-[60ch] text-muted-foreground">
            These two pay for themselves in a way you can count in the first month.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-px border bg-border md:grid-cols-2">
          {firstModules.map((module, index) => (
            <Reveal as="li" key={module.title} delay={index * 0.06} className="bg-background">
              <Link
                href={module.href}
                className="block h-full p-6 transition-colors hover:bg-muted md:p-8"
              >
                <h4 className="text-xl font-medium">{module.title}</h4>
                <p className="mt-3 text-muted-foreground">{module.body}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="plate-heading">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div>
            <SectionHeading
              id="plate-heading"
              eyebrow="Demo build"
              title="The car's history on screen before the customer has parked."
            />
          </div>
          <Reveal className="md:pt-10">
            <p className="text-lg text-muted-foreground">
              A camera at the gate reads the number plate as the car arrives and pulls up its full
              service history: last visit, work done, parts fitted and what is due. This is a demo
              we built, not a delivered project. Ask us to show it to you.
            </p>
            <Link
              href="/services/computer-vision"
              className="mt-6 inline-block text-sm text-accent underline"
            >
              More on camera based systems
            </Link>
          </Reveal>
        </div>
      </Section>

      <CtaBlock
        title="Book a free workshop audit"
        body="We spend half a day in your workshop, follow one car from the gate to delivery, and hand you a one page report of where you are losing time and money, whether or not you hire us."
      />
    </main>
  );
}
