"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CALENDLY } from "@/content/data";

const links = [
  { href: "#ventures", label: "Ventures" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "/apps", label: "Apps" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="nav" style={scrolled ? { boxShadow: "0 1px 0 rgba(0,0,0,0.03)" } : {}}>
      <div className="wrap nav-inner">
        <Link href="/" className="nav-brand">
          ALEX<span className="dot" />GOLIMBIEVSKY
        </Link>

        <div className="nav-links">
          {links.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-nav"
          >
            Let&apos;s connect <span className="arrow-circle" aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <button
          className="nav-burger"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span style={open ? { transform: "rotate(45deg) translate(4px, 4px)" } : {}} />
          <span style={open ? { opacity: 0 } : {}} />
          <span style={open ? { transform: "rotate(-45deg) translate(5px, -5px)" } : {}} />
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          {links.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ marginTop: 12, width: "100%" }}
          >
            Let&apos;s connect
          </a>
        </div>
      )}
    </nav>
  );
}
