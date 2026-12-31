/*
 * Site copy that more than one page uses. Rules for anything added here:
 * plain language, outcome first, technology second, no invented proof, and
 * no em or en dashes.
 *
 * The site sells one thing: purpose trained computer vision running on the
 * cameras a business already owns. Everything else we build lives on
 * /capabilities and is reached from the footer only.
 */

/** What cameras do today in most businesses. Observations, not sales copy. */
export const problems = [
  {
    title: "Cameras record. They do not prevent.",
    body: "Footage is reviewed after a loss, which is the one moment it can no longer help.",
  },
  {
    title: "Nobody is watching the screens.",
    body: "One person cannot watch sixteen feeds for eight hours, and nobody expects them to.",
  },
  {
    title: "Most footage is never watched at all.",
    body: "It is overwritten within a few weeks, having been seen by no one.",
  },
  {
    title: "By the time you look, you are counting the cost.",
    body: "You learn what happened. You do not learn it in time to stop it.",
  },
];

export type HowStep = {
  number: string;
  title: string;
  body: string;
  /** Step 02 is the one that sets us apart, so it gets more room on the page. */
  emphasis?: boolean;
};

export const howItWorks: HowStep[] = [
  {
    number: "01",
    title: "Define",
    body: "We sit with the operator and define the failure precisely enough to measure it. A camera cannot detect a vague problem, so this is where most of the thinking happens.",
  },
  {
    number: "02",
    title: "Data",
    body: "We establish whether a dataset can teach a model this task, combining public data with footage from the site. If it cannot, we say so and decline the use case.",
    emphasis: true,
  },
  {
    number: "03",
    title: "Train",
    body: "We train and validate a model for that single job and measure its false positive rate on real footage from the site, not on a benchmark.",
  },
  {
    number: "04",
    title: "Deploy",
    body: "The model runs on an edge device wired into the existing cameras. Alerts reach a phone in seconds.",
  },
];

export type UseCaseStatus = "Pilot in progress" | "Demo build" | "In development";

export type UseCase = {
  title: string;
  status: UseCaseStatus;
  body: string;
  icon: "package" | "scan-line" | "hard-hat" | "door-closed";
};

/**
 * What we can detect. The status label is not decoration: a planned detector
 * is never presented as an available one.
 */
export const useCases: UseCase[] = [
  {
    title: "Unrecorded parts movement",
    status: "Pilot in progress",
    body: "A part leaves the store without a job card against it. The camera over the counter sees the movement and flags the ones with no matching record. This is our first deployment, running now in an automobile service workshop.",
    icon: "package",
  },
  {
    title: "Number plate recognition at the gate",
    status: "Demo build",
    body: "Reads the plate as a vehicle arrives and puts its full history on screen before the driver has parked. Works on the gate camera already in place.",
    icon: "scan-line",
  },
  {
    title: "Safety gear on the floor",
    status: "In development",
    body: "Detects a person working without the gear the site requires, in the areas where it is required. Built to be checked against a site's own rules rather than a generic standard.",
    icon: "hard-hat",
  },
  {
    title: "Restricted and after hours areas",
    status: "In development",
    body: "Flags a person in a zone they should not be in, or in any zone outside working hours. Useful where a door log exists but tells you nothing about who actually went through.",
    icon: "door-closed",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Do we need to buy new cameras?",
    answer:
      "Usually not. We work with what is already installed, over RTSP or ONVIF, which covers most mixed brand and older systems. The question is never the brand, it is whether a camera can actually see the thing we need to detect. We check that during the site visit and tell you plainly if one needs moving or replacing.",
  },
  {
    question: "What happens when the internet goes down?",
    answer:
      "Nothing stops. The model runs on a device at your site, not in a data centre, so detection continues through a dropped connection and through a power cut if the device is on your existing backup. Alerts queue and arrive when the connection returns.",
  },
  {
    question: "Where is our footage stored?",
    answer:
      "Where it is stored today. Video is processed on the device at your premises and is not uploaded to us or to any cloud service. What leaves the site is an alert: a short message, and a still frame only if you ask for one.",
  },
  {
    question: "How long does a pilot take?",
    answer:
      "The site visit is half a day. After that it depends almost entirely on whether usable footage of the failure already exists. If it does, a first working detector takes a few weeks. If the event is rare and has to be recorded first, it takes longer, and we will tell you that before you commit to anything.",
  },
  {
    question: "What does it cost to start?",
    answer:
      "The site visit and the written assessment that follows it cost nothing, whether or not you go ahead. We price a pilot only after we have seen your cameras and confirmed the problem can be taught to a model. Quoting before that would be guessing.",
  },
  {
    question: "Do you work outside Sri Lanka?",
    answer:
      "We are based in Colombo and our first deployments are here, because this work needs people on site during setup. We will talk to anyone within reach of a visit. Say where you are and we will tell you honestly whether we can support you properly.",
  },
];

/** The first deployment. Anonymised, in progress, and no invented results. */
export const pilot = {
  eyebrow: "Pilot in focus",
  title: "Parts leaving a workshop store with no record",
  sector: "Automobile service workshop, Western Province",
  problem:
    "Parts were being taken from the store during a job and not written against the job card. Nobody was stealing. The record simply did not survive a busy afternoon, so the workshop was buying stock it had already used and billing for less than it had fitted.",
  approach:
    "One camera over the parts counter. A model trained to recognise a part leaving the counter, checked against the job cards open at that moment. Anything with no matching record goes to the owner's phone the same day, while people still remember the job.",
  measuring:
    "Two numbers. How many unrecorded movements are caught, and how many flagged movements turn out to be fine. The second number is the one that decides whether a system like this is worth keeping, because a detector that cries wolf gets switched off within a week.",
  status:
    "This deployment is in progress. We are not publishing results until there are enough of them to mean anything.",
};

export type Capability = {
  title: string;
  body: string;
};

/**
 * The rest of what we build. These are real services and they still pay the
 * bills, but they do not compete for attention on the homepage. This page is
 * linked from the footer and nowhere else.
 */
export const capabilities: Capability[] = [
  {
    title: "Custom business software",
    body: "Job cards, stock, billing and customer records in one place a team can actually use. We replace the part that loses the most money first, then grow it one piece at a time. Web based, works on the phones already in the building, and keeps working on a poor connection.",
  },
  {
    title: "Voice and chat assistants",
    body: "Real time voice agents that answer the phone, take a booking and confirm it on WhatsApp, in English, Sinhala or Tamil. Built on LiveKit. Every conversation is logged so it can be reviewed, and the caller can reach a person whenever they want one.",
  },
  {
    title: "AI agents and automation",
    body: "Quotations, follow ups, reports and data entry handled without someone retyping the same information every day. The agents work inside clear limits, a person approves anything that matters, and everything they do is logged.",
  },
  {
    title: "Private and offline AI",
    body: "Model training and fine tuning on your own data, deployed on your own hardware, for records that cannot leave the building and for sites with no reliable connection. We train task specific models rather than only calling a third party API.",
  },
  {
    title: "Websites and online stores",
    body: "Fast, simple sites that show up in local search and make it easy to book, buy or call. No page builder bloat. The domain, the hosting and the logins stay in your name.",
  },
  {
    title: "Support and improvement",
    body: "Hosting, backups, fixes and small changes for a fixed monthly fee, with one named person who knows your system. Software nobody looks after slowly stops working.",
  },
];

/**
 * The founders, for a future About section. Leave empty until names, roles and
 * photos are confirmed.
 */
export const team: { name: string; role: string; photo?: string }[] = [];
