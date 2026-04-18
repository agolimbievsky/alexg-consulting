import Link from "next/link";
import { APPS } from "@/content/data";

export const metadata = {
  title: "Apps & Tools | Alex Golimbievsky",
  description: "Internal tools and applications built by Alex Golimbievsky.",
  robots: "noindex,follow",
};

export default function AppsPage() {
  return (
    <section className="section-white">
      <div className="wrap page-head">
        <span className="label">Tools &amp; Apps</span>
        <h1>Built to operate.</h1>
        <p>
          Small internal tools I&rsquo;ve built for my businesses and my own workflows. Listed here for transparency, some use Google APIs, so their data handling is documented per-app below.
        </p>
      </div>
      <div className="wrap">
        <div className="apps-grid">
          {APPS.map((a) => (
            <Link key={a.slug} href={`/apps/${a.slug}`} className="app-card">
              <h3>{a.name}</h3>
              <p className="desc">{a.description}</p>
              <div className="chips">
                {a.internal && <span className="chip chip-internal">Internal</span>}
                {a.googleOAuth && <span className="chip chip-oauth">Google OAuth</span>}
              </div>
              <span className="view">View details &rarr;</span>
            </Link>
          ))}
        </div>

        <div className="privacy-panel" style={{ marginBottom: 80 }}>
          <div className="ico">G</div>
          <div>
            <h3>Privacy &amp; Google API data handling</h3>
            <p>
              Some of these tools use Google OAuth to access Google services on behalf of authorized users. Data accessed through Google APIs is used solely for the stated purpose and is not shared with third parties. For full details, see our <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
