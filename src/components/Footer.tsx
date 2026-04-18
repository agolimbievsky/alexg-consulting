import Link from "next/link";
import { CALENDLY } from "@/content/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="name">
              ALEX
              <span style={{ display: "inline-block", width: 6, height: 6, background: "var(--gold)", borderRadius: "50%", margin: "0 10px 2px" }} />
              GOLIMBIEVSKY
            </div>
            <div className="tag">
              Coach. Consultant. Operator. Builder. Based in the U.S., working with founders everywhere.
            </div>
          </div>
          <div className="footer-col">
            <h4>Work</h4>
            <a href="https://www.exitstudio.vc" target="_blank" rel="noopener noreferrer">ExitStudio</a>
            <a href="https://www.yamumedia.com" target="_blank" rel="noopener noreferrer">YAMU Media</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Coaching &amp; Consulting</a>
          </div>
          <div className="footer-col">
            <h4>Site</h4>
            <Link href="#about">About</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/apps">Apps &amp; Tools</Link>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="https://www.linkedin.com/in/alexgolimbievsky/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Book a call</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Schedule a call</a>
          </div>
        </div>
        <div className="footer-bot">
          <div>&copy; {new Date().getFullYear()} Catalyst Consulting LLC. All rights reserved.</div>
          <div>Built on Next.js. Hosted on Vercel.</div>
        </div>
      </div>
    </footer>
  );
}
