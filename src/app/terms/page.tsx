export const metadata = {
  title: "Terms of Service | Alex Golimbievsky",
  description: "Terms of service for alexg.consulting.",
};

const sections = [
  "1. Acceptance of Terms",
  "2. Website Use and Purpose",
  "3. Tools and Applications",
  "4. Intellectual Property",
  "5. Prohibited Conduct",
  "6. No Warranties",
  "7. Limitation of Liability",
  "8. Indemnification",
  "9. Modifications to Terms",
  "10. Governing Law",
  "11. Severability",
];

const paras = [
  'By accessing or using alexg.consulting (the "Website"), operated by Catalyst Consulting LLC ("we," "us," "our"), you agree to these Terms of Service ("Terms"). If you do not agree, please do not use the Website.',
  "The site shares general information about coaching, consulting, and business advisory offerings, as well as internal tools and applications. Merely browsing or requesting a consultation does not establish a formal client relationship.",
  "This Website lists internal tools and applications that may use third-party services including Google APIs. Use of these tools is subject to their respective terms and our Privacy Policy. Access to internal tools is restricted to authorized users only.",
  'All content, including text, visuals, frameworks, and resources ("Content"), is owned or licensed by us. Copying, distributing, or exploiting materials requires written authorization beforehand.',
  "Users may not engage in unlawful activities, interfere with site operations, or provide false information.",
  'The Website and Content are provided "as is" without warranties of any kind. All implied guarantees are disclaimed fully under applicable law.',
  "We are not liable for direct, indirect, incidental, or consequential damages arising from your use of, or inability to use, the Website, Content, or any tools or applications listed herein.",
  "Users must defend and protect the operator against claims, expenses, and legal fees stemming from misuse.",
  "Updates may occur anytime; posting constitutes notice, and continued access signals acceptance.",
  "Oklahoma state law governs; disputes resolve in Oklahoma courts exclusively.",
  "Invalid provisions don\u2019t nullify the remainder; these Terms supersede all previous understandings.",
];

export default function TermsPage() {
  return (
    <section className="section-white legal">
      <div className="wrap" style={{ paddingTop: 80, paddingBottom: 96 }}>
        <div className="legal-grid">
          <div>
            <span className="label">Legal</span>
            <h1 style={{ marginTop: 12 }}>Terms of Service</h1>
            <div className="effective">Effective: April 18, 2026 &middot; Catalyst Consulting LLC</div>

            {sections.map((h, i) => (
              <div key={h}>
                <h2 id={`s${i}`}>{h}</h2>
                <p>{paras[i]}</p>
              </div>
            ))}
          </div>

          <aside className="toc">
            <h5>On this page</h5>
            {sections.map((s, i) => <a key={s} href={`#s${i}`}>{s}</a>)}
          </aside>
        </div>
      </div>
    </section>
  );
}
