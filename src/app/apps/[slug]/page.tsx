import { notFound } from "next/navigation";
import Link from "next/link";
import { apps } from "@/content/apps";

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const app = apps.find((a) => a.slug === params.slug);
  if (!app) return {};
  return {
    title: `${app.name} | Alex Golimbievsky`,
    description: app.description,
  };
}

export default function AppPage({ params }: { params: { slug: string } }) {
  const app = apps.find((a) => a.slug === params.slug);
  if (!app) notFound();

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[800px] px-6 py-20">
        <Link
          href="/apps"
          className="text-sm text-text-secondary hover:text-navy transition-colors"
        >
          &larr; All Apps
        </Link>

        <h1 className="mt-6 font-heading text-navy font-bold text-3xl md:text-4xl">
          {app.name}
        </h1>

        <div className="mt-2 flex gap-2">
          {app.internal && (
            <span className="text-xs font-medium text-text-secondary bg-bg-alt px-3 py-1 rounded-full">
              Internal Tool
            </span>
          )}
          {app.googleOAuth && (
            <span className="text-xs font-medium text-navy-light bg-bg-alt px-3 py-1 rounded-full">
              Google OAuth
            </span>
          )}
        </div>

        <p className="mt-8 text-text-secondary leading-relaxed text-lg">
          {app.longDescription}
        </p>

        {app.url && (
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-navy-cta text-white font-medium px-6 py-3 rounded-full hover:bg-navy-hover transition-colors text-sm"
          >
            Open App &rarr;
          </a>
        )}

        {app.googleOAuth && (
          <div className="mt-12 p-6 bg-bg-alt rounded-xl border border-border">
            <h2 className="font-heading text-navy font-semibold text-lg">
              Google API Data Usage
            </h2>
            <p className="mt-2 text-text-secondary text-sm leading-relaxed">
              This application uses Google OAuth to authenticate and access the
              following Google services:
            </p>
            <ul className="mt-3 space-y-1">
              {app.scopes.map((scope) => (
                <li
                  key={scope}
                  className="text-sm text-text-secondary flex items-start gap-2"
                >
                  <span className="text-gold mt-0.5">&#9679;</span>
                  {scope}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-text-secondary text-sm leading-relaxed">
              Data accessed through Google APIs is used solely for the purposes
              described above and is not stored beyond the active session or
              shared with third parties. You can revoke access at any time
              through your{" "}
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
            <p className="mt-2 text-text-secondary text-sm">
              For full details, see our{" "}
              <Link
                href="/privacy"
                className="text-navy-light hover:text-navy underline"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms"
                className="text-navy-light hover:text-navy underline"
              >
                Terms of Service
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
