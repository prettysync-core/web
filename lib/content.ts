/*
 * Site copy that more than one page uses. Rules for anything added here:
 * plain language, outcome first, technology second, no invented proof, and
 * no em or en dashes.
 */

export type ServiceIcon =
  "clipboard" | "globe" | "phone" | "workflow" | "scan" | "cpu" | "lifebuoy";

export type Service = {
  slug: string;
  headline: string;
  subtitle: string;
  summary: string;
  icon: ServiceIcon;
  /** Shown as the larger card on the homepage. */
  featured?: boolean;
  intro: string;
  includes: string[];
  fitFor: string[];
  howWeBuild: string;
};

/** The seven service lines, in the order the brief sets. Do not reorder. */
export const services: Service[] = [
  {
    slug: "custom-business-software",
    headline: "Run your business on a system, not on paper",
    subtitle: "Custom business software",
    summary:
      "Job cards, stock, billing and customer records in one place your team can actually use.",
    icon: "clipboard",
    intro:
      "Most small businesses run on notebooks, spreadsheets and one person's memory. We replace the part that loses you the most money first, then grow it one piece at a time.",
    includes: [
      "Job cards and work orders",
      "Stock and inventory with reorder alerts",
      "Billing, invoicing and credit tracking",
      "Customer records and service history",
      "Owner dashboards: what came in, what went out, who did what",
    ],
    fitFor: [
      "Work is written on paper and sometimes lost",
      "Nobody can say what is in the store right now",
      "Month end reports are built by hand",
    ],
    howWeBuild:
      "Web based, works on the phones and tablets you already have, and keeps working on a poor connection. Your data stays yours, and you can export it at any time.",
  },
  {
    slug: "websites",
    headline: "A website that brings you customers",
    subtitle: "Websites and online stores",
    summary:
      "A fast site people find on Google, with booking, a catalogue and payments where you need them.",
    icon: "globe",
    intro:
      "A website should bring in work, not just exist. We build fast, simple sites that show up in local search and make it easy for a customer to book, buy or call.",
    includes: [
      "Business websites that load quickly on a mid range phone",
      "Online booking and enquiry forms",
      "Product catalogues and online stores",
      "Card and local payment options",
      "Google Business profile and local search setup",
    ],
    fitFor: [
      "Customers cannot find you when they search",
      "Bookings only come in by phone",
      "You sell products but only in person",
    ],
    howWeBuild:
      "Modern, lightweight builds with no page builder bloat. You get the login, the domain and the hosting in your own name.",
  },
  {
    slug: "voice-and-chat-assistants",
    headline: "Answer every customer, even when nobody picks up",
    subtitle: "Voice and chat assistants",
    summary:
      "A voice agent that answers your phone and takes the booking, plus WhatsApp and web chat in English, Sinhala and Tamil.",
    icon: "phone",
    featured: true,
    intro:
      "When the phone rings and everyone is busy, that booking goes to someone else. We build voice agents that answer the call, take the booking and confirm it on WhatsApp. This is the work we do every day.",
    includes: [
      "Phone answering agents that take bookings and answer common questions",
      "WhatsApp and website chat assistants",
      "English, Sinhala and Tamil",
      "Booking confirmations and reminders on WhatsApp",
      "Hand over to a person whenever the caller needs one",
    ],
    fitFor: [
      "Calls are missed while staff are busy",
      "The same questions are answered all day",
      "Customers message after hours and wait until morning",
    ],
    howWeBuild:
      "Real time voice agents built on LiveKit, the same stack we work on in production every day. Every conversation is logged so you can review it.",
  },
  {
    slug: "ai-automation",
    headline: "Software that does the repetitive work",
    subtitle: "AI agents and automation",
    summary:
      "Quotations, follow ups, reports, data entry and document handling, done without someone typing it all again.",
    icon: "workflow",
    intro:
      "If someone in your business copies the same information from one place to another every day, software can do it. We build agents that handle the routine work and pass the exceptions to a person.",
    includes: [
      "Quotations prepared in minutes",
      "Follow ups sent on time, every time",
      "Weekly and monthly reports built automatically",
      "Data entry from invoices, forms and documents",
      "Connections between the tools you already use",
    ],
    fitFor: [
      "Quotes take an hour and customers leave",
      "Follow ups depend on someone remembering",
      "Reports eat a day every month",
    ],
    howWeBuild:
      "Agents that work inside clear limits, with a person approving anything that matters. Everything they do is logged and can be checked.",
  },
  {
    slug: "computer-vision",
    headline: "Cameras that see what people miss",
    subtitle: "Computer vision",
    summary:
      "Safety gear checks, quality inspection, number plate recognition, counting and access control on the cameras you already have.",
    icon: "scan",
    intro:
      "Most businesses already have cameras that only get watched after something has gone wrong. We turn them into systems that notice things as they happen and tell the right person.",
    includes: [
      "Workplace safety and PPE monitoring",
      "Quality inspection on a production line",
      "Number plate recognition at the gate",
      "Counting people, vehicles and goods",
      "Access control and after hours alerts",
    ],
    fitFor: [
      "Safety rules are hard to check on a busy floor",
      "Defects are found by the customer, not by you",
      "You need to know who came in and when",
    ],
    howWeBuild:
      "Runs on site on a small computer next to your recorder, so it keeps working when the internet or the power drops. Uses your existing cameras wherever they can see clearly.",
  },
  {
    slug: "private-ai",
    headline: "AI that runs on your own hardware",
    subtitle: "Private and offline AI",
    summary:
      "We fine tune and train our own models on your data and run them on your premises, for data that cannot leave the building.",
    icon: "cpu",
    intro:
      "Some data cannot go to someone else's server: patient records, bank documents, factory process data. And some sites have no reliable internet. For both, we train and fine tune models ourselves and deploy them on your hardware.",
    includes: [
      "Small language model fine tuning on your own documents and data",
      "Custom model training for vision and language tasks",
      "On premise and on device deployment",
      "Offline operation for sites with poor connectivity",
      "Evaluation against your own examples before anything goes live",
    ],
    fitFor: [
      "Banks, hospitals, insurers and factories with sensitive data",
      "Sites with no reliable internet connection",
      "Teams that need predictable costs instead of per call API bills",
    ],
    howWeBuild:
      "We train and fine tune our own models rather than only calling a third party API. Open models, sized to run on modest hardware, with the trained model delivered to you.",
  },
  {
    slug: "support",
    headline: "We keep it running",
    subtitle: "Monthly support and improvement",
    summary:
      "Hosting, backups, fixes, small changes and one improvement every month, for a fixed monthly fee.",
    icon: "lifebuoy",
    intro:
      "Software that nobody looks after slowly stops working. Every project we build can come with a monthly plan, so you are never left with a system nobody can fix.",
    includes: [
      "Hosting and monitoring",
      "Daily backups",
      "Fixes when something breaks",
      "Small changes as your business changes",
      "One improvement every month",
    ],
    fitFor: [
      "You were let down by a developer who disappeared",
      "You want one number to call when something is wrong",
      "You want the system to get better, not just keep running",
    ],
    howWeBuild:
      "A fixed monthly fee, a named person who knows your system, and a short note each month of what we fixed and what we improved.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

/** Proof we can state as fact. Keep this list true. */
export const proof = [
  "Alibaba AI Buildathon 2026 winner",
  "Pilot deployment running",
  "LiveKit voice agents in production",
  "Colombo based",
];

/** What we see in local businesses, written as observations. */
export const problems = [
  {
    title: "Work is tracked on paper.",
    body: "Job cards go missing, and then the bill gets argued over.",
  },
  {
    title: "Missed calls were bookings.",
    body: "The phone rings while everyone is busy, and the customer calls someone else.",
  },
  {
    title: "Nobody can count the stock.",
    body: "A job waits for a part nobody knew had run out.",
  },
  {
    title: "Reports are built by hand.",
    body: "Someone loses a day every month adding up what the system should already know.",
  },
];

export type Industry = {
  slug: string;
  name: string;
  summary: string;
  href: string;
};

export const industries: Industry[] = [
  {
    slug: "automobile-workshops",
    name: "Automobile service workshops",
    summary:
      "Digital job cards, service history by number plate, reminders that bring cars back, and a voice agent that takes bookings while everyone is under a car.",
    href: "/industries/automobile-workshops",
  },
  {
    slug: "manufacturing",
    name: "Light manufacturing",
    summary: "Production tracking, quality inspection on camera, and safety monitoring.",
    href: "/industries/manufacturing",
  },
  {
    slug: "retail-and-wholesale",
    name: "Retail and wholesale",
    summary: "Stock you can count, credit you can track, and customers who come back.",
    href: "/industries/retail-and-wholesale",
  },
];

export type DemoLabel = "Demo build" | "Pilot in progress";

/**
 * Work we can show. A demo is never a delivered client project, and the label
 * must say so. TODO: add a screen recording or still frame to each.
 */
export const work: { title: string; label: DemoLabel; body: string; service: string }[] = [
  {
    title: "Service workshop system",
    label: "Pilot in progress",
    body: "A deployment running with an automobile service workshop. We are building it one module at a time, starting with the problem that costs the workshop most.",
    service: "custom-business-software",
  },
  {
    title: "Voice booking agent",
    label: "Demo build",
    body: "Answers the workshop phone, takes the booking, and confirms it on WhatsApp. Built on LiveKit real time voice.",
    service: "voice-and-chat-assistants",
  },
  {
    title: "Number plate recognition at the gate",
    label: "Demo build",
    body: "Reads the plate as a car arrives and puts its full service history on screen before the customer has parked.",
    service: "computer-vision",
  },
];

/** How an engagement runs. Short on the homepage, expanded on /process. */
export const steps = [
  {
    title: "We come and look",
    body: "A free half day on your floor. We map how work actually moves and hand you a one page report of where you are losing time and money.",
    detail: [
      "We watch one job from start to finish and ask the people doing it.",
      "You get a one page report within a few days, whether or not you hire us.",
      "No laptop, no slide deck, no sales pitch.",
    ],
  },
  {
    title: "We build the smallest useful piece first",
    body: "One module, one fixed price, solving the problem that costs you most. You see it working before you spend more.",
    detail: [
      "We agree one problem, one module, one price and one date.",
      "You see progress every week, on your own phone.",
      "When it works, you decide what comes next. Nothing is bundled.",
    ],
  },
  {
    title: "We keep it running",
    body: "Hosting, backups, fixes and one improvement every month, so the system keeps getting better.",
    detail: [
      "A fixed monthly fee and one person who knows your system.",
      "A short note each month of what we fixed and improved.",
      "Your data and your accounts stay in your name.",
    ],
  },
];

export type PricingBand = {
  name: string;
  /** Starting figure as shown, for example "LKR 150,000". Null until confirmed. */
  from: string | null;
  unit?: string;
  timeline: string;
  body: string;
  includes: string[];
};

/**
 * Three bands. TODO: confirm the starting figures and timelines. While a
 * figure is null the card says the price is confirmed after the audit.
 */
export const pricing: PricingBand[] = [
  {
    name: "First module",
    from: null,
    timeline: "2 to 4 weeks",
    body: "One problem solved properly. The usual place to start.",
    includes: [
      "One module, for example service reminders or a booking agent",
      "Set up on your phones and computers",
      "Training for your team",
    ],
  },
  {
    name: "Business system",
    from: null,
    timeline: "6 to 12 weeks",
    body: "Several modules working together once the first one has proved itself.",
    includes: [
      "Job cards, stock, billing and customer records",
      "Owner dashboard",
      "Data moved over from your current records",
    ],
  },
  {
    name: "Support plan",
    from: null,
    unit: "per month",
    timeline: "Monthly, cancel any time",
    body: "Hosting, backups, fixes and one improvement every month.",
    includes: [
      "Hosting, monitoring and daily backups",
      "Fixes and small changes",
      "One improvement every month",
    ],
  },
];

/**
 * The founders, for the About page. Leave empty until names, roles and photos
 * are confirmed: the page hides the team row while this is empty.
 */
export const team: { name: string; role: string; photo?: string }[] = [];
