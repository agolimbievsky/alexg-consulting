import Link from "next/link";
import { apps } from "@/content/apps";

export const metadata = {
  title: "Apps & Tools | Alex Golimbievsky",
  description:
    "Internal tools and applications built by Alex Golimbievsky for business operations and productivity.",
};

export default function AppsPage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <p className="label mb-3">Tools & Apps</p>
        <h1 className="font-heading text-navy font-bold text-4xl md:text-5xl">
          Built to operate.
        </h1>
        <p className="mt-4 text-text-secondary max-w-2xl text-lg">
          Internal tools built for my businesses and workflows. These
          applications power day-to-day operations across ExitStudio, YAMU
          Media, and my consulting practice.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {apps.map((app) => (
            <Link
              key={app.slug}
              href={`/apps/${app.slug}`}
              className="bg-bg rounded-xl p-8 border border-border hover:shadow-lg transition-shadow block"
            >
              <h2 className="font-heading text-navy font-semibold text-xl">
                {app.name}
              </h2>
              <p className="mt-3 text-text-secondary text-sm leading-relaxed">
                {app.description}
              </p>
              {app.internal && (
                <span className="inline-block mt-4 text-xs font-medium text-text-secondary bg-bg-alt px-3 py-1 rounded-full">
                  Internal Tool
                </span>
              )}
              {app.googleOAuth && (
                <span className="inline-block mt-4 ml-2 text-xs font-medium text-navy-light bg-bg-alt px-3 py-1 rounded-full">
                  Google OAuth
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-16 p-8 bg-bg-alt rounded-xl border border-border">
          <h3 className="font-heading text-navy font-semibold text-lg">
            Privacy & Data Handling
          </h3>
          <p className="mt-2 text-text-secondary text-sm leading-relaxed">
            Some of these tools use Google OAuth to access Google services on
            behalf of authorized users. Data accessed through Google APIs is
            used solely for the stated purpose and is not shared with third
            parties. For full details, see our{" "}
            <Link
              href="/privacy"
              className="text-navy-light hover:text-navy underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
