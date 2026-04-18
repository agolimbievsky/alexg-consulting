export interface Venture {
  name: string;
  description: string;
  url: string;
  cta: string;
}

export const ventures: Venture[] = [
  {
    name: "ExitStudio",
    description:
      "A growth partnership firm that scales proven businesses by investing capital, teams, and systems alongside founders. We only win when you do.",
    url: "https://www.exitstudio.co",
    cta: "Learn more",
  },
  {
    name: "YAMU Media",
    description:
      "A performance marketing agency that finds winning ads for a living. We help companies crack their first scalable, profitable ad and turn it into a growth engine.",
    url: "https://www.yamumedia.com",
    cta: "Learn more",
  },
  {
    name: "Coaching & Consulting",
    description:
      "1:1 advisory for founders and operators navigating product strategy, growth, hiring, and operational excellence. Hands-on, not theoretical.",
    url: "https://calendly.com/agolimbievsky/30min",
    cta: "Book a call",
  },
];
