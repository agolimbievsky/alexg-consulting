export const VENTURES = [
  {
    role: "Partner",
    name: "ExitStudio",
    description:
      "A growth partnership firm that scales proven businesses by investing capital, teams, and systems alongside founders. We only win when you do.",
    url: "https://www.exitstudio.vc",
    cta: "Visit ExitStudio",
  },
  {
    role: "Partner",
    name: "YAMU Media",
    description:
      "A performance marketing agency that finds winning ads for a living. We help companies crack their first scalable, profitable ad and turn it into a growth engine.",
    url: "https://www.yamumedia.com",
    cta: "Visit YAMU Media",
  },
  {
    role: "1:1 Advisory",
    name: "Coaching & Consulting",
    description:
      "Hands-on, not theoretical. Direct work with founders and operators on product strategy, growth, hiring, and operational excellence, for a handful of clients a year.",
    url: "https://calendly.com/agolimbievsky/30min",
    cta: "Book a 30-min call",
  },
];

export const TESTIMONIALS = [
  {
    name: "Danielle Atkins",
    title: "CEO & Founder, Land & Ladies",
    quote:
      "Alex provided clarity on where to focus by understanding my current stage, budget, and concerns for future growth.",
  },
  {
    name: "Brandon Blinn",
    title: "CEO & Founder, Blinn Fitness",
    quote:
      "Alex helped me identify backend system flaws and optimize processes. I implemented his suggestions and saw immediate results.",
  },
  {
    name: "Angela Suttle",
    title: "Owner, Suttle Ridge at Degray",
    quote:
      "Working with Alex had significant impact scaling my business through improvement strategies, new tactics, and operational excellence.",
  },
  {
    name: "Robin Walters",
    title: "Managing Partner, Rogue Recruitment",
    quote:
      "Working with Alex has transformed my life. He balances challenging me with support, serving as an amazing mentor and steadfast friend.",
  },
];

export const STATS = [
  { num: 13, plus: true, label: "Years operating and advising" },
  { num: 250, plus: true, label: "Founders advised since 2019" },
  { num: 2, plus: false, label: "Founder exits" },
  { num: 20, plus: true, prefix: "$", suffix: "M", label: "SaaS exit, operated firsthand" },
];

export const APPS = [
  {
    slug: "audit-request-generator",
    name: "Audit Request Generator",
    description:
      "Streamlines audit request workflows for accounting and compliance teams.",
    longDescription:
      "A web application that automates the creation and management of audit request documents. Built to reduce manual overhead for accounting teams handling recurring audit cycles. Generates structured requests, tracks status, and maintains a clean audit trail.",
    url: "https://audit-request-generator.vercel.app",
    internal: true,
    googleOAuth: false,
    scopes: [] as string[],
  },
  {
    slug: "yamu-planning-hub",
    name: "YAMU Planning Hub",
    description:
      "AI-powered meeting intelligence and planning for the YAMU Media team.",
    longDescription:
      "An internal planning tool that integrates AI-powered meeting transcription and analysis with project planning workflows. Processes meeting recordings, extracts action items, and surfaces insights to keep the YAMU Media team aligned and moving forward.",
    url: "https://yamu-planning-hub.vercel.app",
    internal: true,
    googleOAuth: true,
    scopes: ["Google Calendar (read/write)", "Gmail (read-only)"],
  },
  {
    slug: "alexs-ea",
    name: "Alex's EA",
    description:
      "Personal AI executive assistant for email triage, calendar management, and communications.",
    longDescription:
      "An AI-powered executive assistant system that pulls from Gmail, Google Calendar, Slack, and ClickUp to deliver prioritized morning briefs, midday pulses, and afternoon wraps. Triages incoming messages by urgency, drafts responses, and tracks follow-up threads.",
    url: null,
    internal: true,
    googleOAuth: true,
    scopes: [
      "Gmail (read and send)",
      "Google Calendar (read/write)",
      "Google Drive (read-only)",
    ],
  },
];

export const CALENDLY = "https://calendly.com/agolimbievsky/30min";

export const MARQUEE_ITEMS = [
  "Venture Partner", "SaaS Turnaround", "Ecommerce Growth",
  "Performance Marketing", "Founder Coaching", "Portfolio Advisory",
  "Exit Strategy", "Fractional Leadership", "Operational Excellence",
];
