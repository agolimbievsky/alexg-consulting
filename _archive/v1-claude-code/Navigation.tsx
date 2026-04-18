"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "#ventures", label: "Ventures" },
  { href: "#about", label: "About" },
  { href: "/apps", label: "Apps" },
  { href: "#testimonials", label: "Testimonials" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="mx-auto max-w-[1200px] px-6 flex items-center justify-between h-16">
        <Link
          href="/"
          className="font-heading text-lg font-semibold tracking-wide text-navy"
        >
          ALEX GOLIMBIEVSKY
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-navy transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://calendly.com/agolimbievsky/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-navy-cta text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-navy-hover transition-colors"
          >
            Let&apos;s Connect
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-navy transition-transform ${open ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-navy transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-navy transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-border px-6 py-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-text-secondary hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://calendly.com/agolimbievsky/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-navy-cta text-white text-sm font-medium px-5 py-2.5 rounded-full text-center hover:bg-navy-hover transition-colors"
          >
            Let&apos;s Connect
          </a>
        </div>
      )}
    </nav>
  );
}
