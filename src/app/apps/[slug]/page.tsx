import { notFound } from "next/navigation";
import Link from "next/link";
import { APPS } from "@/content/data";

export function generateStaticParams() {
  return APPS.map((app) => ({ slug: app.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const app = APPS.find((a) => a.slug === params.slug);
  if (!app) return {};
  return {
    title: `${app.name} | Alex Golimbievsky`,
    description: app.description,
    robots: "noindex,follow",
  };
}

export default function AppPage({ params }: { params: { slug: string } }) {
  const app = APPS.find((a) => a.slug === params.slug);
  if (!app) notFound();

  return (
    <section className="section-white">
      <div className="wrap-narrow app-detail" style={{ paddingTop: 80, paddingBottom: 96 }}>
        <Link href="/apps" className="back-link">&larr; All apps</Link>
        <h1>{app.name}</h1>
        <div className="chips" style={{ marginTop: 14, display: "flex", gap: 6 }}>
          {app.internal && <span className="chip chip-internal">Internal Tool</span>}
          {app.googleOAuth && <span className="chip chip-oauth">Google OAuth</span>}
        </div>
        <p className="app-summary">{app.longDescription}</p>

        {app.url && (
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ marginTop: 24 }}
          >
            Open App &rarr;
          </a>
        )}

        {app.googleOAuth && (
          <div className="scope-block">
            <h2><span className="g-dot" /> Google API data usage</h2>
            <p>This application uses Google OAuth to authenticate and access the following Google services:</p>
            <ul>
              {app.scopes.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p>
              Data accessed through Google APIs is used solely for the purposes described above and is not stored beyond the active session or shared with third parties. You can revoke access at any time through your <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google Account settings</a>.
            </p>
            <p style={{ marginTop: 14 }}>
              For full details, see our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>.
            </p>
          </div>
        )}

        {!app.googleOAuth && (
          <div className="scope-block" style={{ background: "var(--bg-alt)" }}>
            <h2><span className="g-dot" /> Data handling</h2>
            <p>This tool operates on data provided by authorized users within our operations and does not connect to third-party Google APIs. For general data handling practices, see our <Link href="/privacy">Privacy Policy</Link>.</p>
          </div>
        )}
      </div>
    </section>
  );
}
