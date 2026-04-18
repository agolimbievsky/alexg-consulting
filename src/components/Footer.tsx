import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="font-heading text-lg font-semibold tracking-wide">
              ALEX GOLIMBIEVSKY
            </p>
            <p className="text-sm text-white/60 mt-1">
              Coach. Consultant. Operator. Builder.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/70">
            <Link href="/apps" className="hover:text-white transition-colors">
              Apps
            </Link>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <a
              href="https://www.linkedin.com/in/alexgolimbievsky/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-sm text-white/40">
          &copy; {new Date().getFullYear()} Catalyst Consulting LLC. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
