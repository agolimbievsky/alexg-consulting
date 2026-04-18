import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Alex Golimbievsky",
  description: "Privacy policy for alexg.consulting and associated tools.",
};

const sections = [
  { id: "intro", h: "1. Introduction" },
  { id: "info", h: "2. Information We Collect" },
  { id: "use", h: "3. How We Use Information" },
  { id: "share", h: "4. Sharing & Disclosure" },
  { id: "google", h: "5. Google API Services User Data" },
  { id: "rights", h: "6. Your Rights & Choices" },
  { id: "security", h: "7. Security" },
  { id: "changes", h: "8. Changes to This Policy" },
  { id: "contact", h: "9. Contact" },
];

export default function PrivacyPage() {
  return (
    <section className="section-white legal">
      <div className="wrap" style={{ paddingTop: 80, paddingBottom: 96 }}>
        <div className="legal-grid">
          <div>
            <span className="label">Legal</span>
            <h1 style={{ marginTop: 12 }}>Privacy Policy</h1>
            <div className="effective">Effective: April 18, 2026 &middot; Catalyst Consulting LLC</div>

            <h2 id="intro">1. Introduction</h2>
            <p>This Privacy Policy explains how Catalyst Consulting LLC (&ldquo;we,&rdquo; &ldquo;us&rdquo;) collects, uses, and protects information in connection with alexg.consulting and the internal tools listed at <Link href="/apps">/apps</Link>.</p>

            <h2 id="info">2. Information We Collect</h2>
            <ul>
              <li>Contact information you submit (e.g. booking a call).</li>
              <li>Standard web analytics (page views, referrer, browser).</li>
              <li>For authorized users of our internal tools, data you expressly authorize via Google OAuth (see Section 5).</li>
            </ul>

            <h2 id="use">3. How We Use Information</h2>
            <p>We use information only to operate the site, respond to inquiries, and deliver the specific functionality of the internal tools you use. We do not sell personal data.</p>

            <h2 id="share">4. Sharing &amp; Disclosure</h2>
            <p>We share information only with infrastructure providers required to operate the site (e.g. hosting, analytics), and only as required by law. We do not share data with advertising networks or data brokers.</p>

            <h2 id="google">5. Google API Services User Data</h2>
            <p>Certain internal tools listed at <Link href="/apps">/apps</Link> use Google OAuth to access a user&rsquo;s Google services. Our use of data received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
            <ul>
              <li><strong>Scope:</strong> data is accessed only within the scopes declared for each app (see each app&rsquo;s detail page).</li>
              <li><strong>Use:</strong> data is used solely to provide the user-facing features described for that app.</li>
              <li><strong>Retention:</strong> data is processed in session; we do not store Google user data beyond what is required to deliver the feature.</li>
              <li><strong>Third parties:</strong> we do not transfer Google user data to third parties except as necessary to provide or improve user-facing features, comply with law, or as part of a merger with prior notice.</li>
              <li><strong>Humans:</strong> no human at Catalyst Consulting LLC reads Google user data except with the user&rsquo;s explicit consent, for security, or where required by law.</li>
              <li><strong>Revocation:</strong> users may revoke access at any time via <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google Account permissions</a>.</li>
            </ul>

            <h2 id="rights">6. Your Rights &amp; Choices</h2>
            <p>You may request access to, correction of, or deletion of your personal information by contacting us at the address below.</p>

            <h2 id="security">7. Security</h2>
            <p>We use reasonable technical and administrative safeguards. No system is perfectly secure, and we cannot guarantee absolute security.</p>

            <h2 id="changes">8. Changes to This Policy</h2>
            <p>We may update this Policy from time to time. Material changes will be posted on this page with an updated effective date.</p>

            <h2 id="contact">9. Contact</h2>
            <p>Catalyst Consulting LLC &middot; Oklahoma &middot; <a href="mailto:alex@alexg.consulting">alex@alexg.consulting</a></p>
          </div>

          <aside className="toc">
            <h5>On this page</h5>
            {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.h}</a>)}
          </aside>
        </div>
      </div>
    </section>
  );
}
