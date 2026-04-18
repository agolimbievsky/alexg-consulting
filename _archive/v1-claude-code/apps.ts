export interface App {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  url: string | null;
  internal: boolean;
  googleOAuth: boolean;
  scopes: string[];
}

export const apps: App[] = [
  {
    slug: "audit-request-generator",
    name: "Audit Request Generator",
    description:
      "Streamlines audit request workflows for accounting and compliance teams.",
    longDescription:
      "A web application that automates the creation and management of audit request documents. Built to reduce manual overhead for accounting teams handling recurring audit cycles. Generates structured requests, tracks status, and maintains a clean audit trail.",
    url: null,
    internal: true,
    googleOAuth: false,
    scopes: [],
  },
  {
    slug: "yamu-planning-hub",
    name: "YAMU Planning Hub",
    description:
      "AI-powered meeting intelligence and planning for the YAMU Media team.",
    longDescription:
      "An internal planning tool that integrates AI-powered meeting transcription and analysis with project planning workflows. Processes meeting recordings, extracts action items, and surfaces insights to keep the YAMU Media team aligned and moving forward.",
    url: null,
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
