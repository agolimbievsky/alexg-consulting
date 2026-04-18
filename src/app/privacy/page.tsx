import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Alex Golimbievsky",
  description: "Privacy policy for alexg.consulting and associated tools.",
};

export default function PrivacyPage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[800px] px-6 py-20">
        <h1 className="font-heading text-navy font-bold text-3xl md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-text-secondary text-sm">
          Effective Date: April 18, 2026
        </p>

        <div className="mt-10 space-y-8 text-navy leading-relaxed">
          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              1. Information We Collect
            </h2>
            <p className="text-text-secondary">
              We collect personal information (name, email, phone number, and
              business details) when you opt-in to learn more, schedule a
              consultation, or download resources. We also gather analytics data
              through cookies and tracking pixels.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              2. How We Use Your Information
            </h2>
            <p className="text-text-secondary">
              We use your personal data to respond to inquiries, provide
              requested content or consultations, send marketing communications
              (email, text), improve our website&apos;s performance, and
              maintain internal records.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              3. Cookies and Tracking Technologies
            </h2>
            <p className="text-text-secondary">
              We use cookies, tracking pixels, and analytics tools to understand
              user behavior, improve user experience, and tailor marketing
              efforts. You can adjust your browser settings to limit cookies if
              desired.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              4. Data Sharing
            </h2>
            <p className="text-text-secondary">
              We sync collected data with our internal CRM and analytics
              platforms. We do not sell or share personal data with third parties
              for their own marketing.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              5. Google API Services User Data
            </h2>
            <p className="text-text-secondary">
              Some tools and applications listed on this website (see{" "}
              <Link
                href="/apps"
                className="text-navy-light hover:text-navy underline"
              >
                Apps &amp; Tools
              </Link>
              ) use Google OAuth to authenticate and access Google services on
              behalf of authorized users. Specifically:
            </p>
            <ul className="mt-3 space-y-2 text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-gold mt-1">&#9679;</span>
                <span>
                  <strong>YAMU Planning Hub</strong> accesses Google Calendar
                  (read/write) and Gmail (read-only) to process meeting
                  intelligence and planning workflows.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-1">&#9679;</span>
                <span>
                  <strong>Alex&apos;s EA</strong> accesses Gmail (read and
                  send), Google Calendar (read/write), and Google Drive
                  (read-only) to provide executive assistant services including
                  email triage, calendar management, and prioritized briefings.
                </span>
              </li>
            </ul>
            <div className="mt-4 space-y-2 text-text-secondary">
              <p>
                Data accessed through Google APIs is used solely for the stated
                purpose of each application and is not shared with third
                parties.
              </p>
              <p>
                Data is processed in real-time and is not stored beyond the
                active session unless explicitly stated in the application&apos;s
                description.
              </p>
              <p>
                You can revoke access at any time through your{" "}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-light hover:text-navy underline"
                >
                  Google Account settings
                </a>
                .
              </p>
              <p>
                This application&apos;s use and transfer of information received
                from Google APIs adheres to the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-light hover:text-navy underline"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              6. Your California Privacy Rights (CCPA)
            </h2>
            <p className="text-text-secondary">
              If you are a California resident, you have rights to: request
              disclosure of personal data we hold, request deletion of your
              personal data, and opt out of the sale of personal data (we do not
              sell data). To exercise these rights, contact us at the
              information below.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              7. Data Retention and Security
            </h2>
            <p className="text-text-secondary">
              We keep personal data only as long as necessary for the purposes
              described, or as required by law. We implement reasonable security
              measures to protect against unauthorized access, use, or
              disclosure.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              8. Marketing and Communications
            </h2>
            <p className="text-text-secondary">
              We only send marketing emails and text messages if you opt in.
              You may unsubscribe from emails by clicking the link provided, or
              stop text messages by replying &quot;STOP.&quot;
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              9. Access, Correction, and Deletion
            </h2>
            <p className="text-text-secondary">
              You can request to access, correct, or delete your personal
              information at any time.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              10. No Minors
            </h2>
            <p className="text-text-secondary">
              Our services are intended for individuals 18 and older. We do not
              knowingly collect personal information from minors.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-semibold text-xl mb-3">
              11. Changes to This Policy
            </h2>
            <p className="text-text-secondary">
              We may update this Privacy Policy periodically. Changes will be
              posted here, and continued use of our website after updates are
              posted constitutes acceptance of the revised Policy.
            </p>
          </div>

          <div className="pt-4 border-t border-border">
            <h2 className="font-heading font-semibold text-xl mb-3">
              Contact
            </h2>
            <p className="text-text-secondary">
              Alex Golimbievsky
              <br />
              Catalyst Consulting LLC
              <br />
              alex@alexg.consulting
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
