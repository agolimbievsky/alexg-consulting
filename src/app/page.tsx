import Image from "next/image";
import { VENTURES, TESTIMONIALS, STATS, CALENDLY, MARQUEE_ITEMS } from "@/content/data";
import Reveal from "@/components/Reveal";
import CountStat from "@/components/CountStat";
import ScrollProgress from "@/components/ScrollProgress";
import Marquee from "@/components/Marquee";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default function Home() {
  return (
    <>
      <ScrollProgress />

      {/* Hero */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-stagger">
              <div className="hero-eyebrow label">Partner &middot; Advisor &middot; Operator</div>
              <h1>
                Coach. Consultant.<br />
                <em>Operator.</em> Builder.
              </h1>
              <p className="hero-tag">
                I&rsquo;m Alex Golimbievsky. Partner at <strong style={{ color: "var(--navy)", fontWeight: 600 }}>ExitStudio</strong> and <strong style={{ color: "var(--navy)", fontWeight: 600 }}>YAMU Media</strong>, and a 1:1 advisor to founders who want someone who has actually run the thing, not just diagrammed it.
              </p>
              <div className="hero-ctas">
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a 30-min call</a>
                <a href="#ventures" className="btn btn-ghost">See what I do &rarr;</a>
                <span className="meta"><span className="pulse" /> Taking 2 new advisory clients this quarter</span>
              </div>
            </div>

            <div className="hero-photo-wrap">
              <div className="hero-photo-frame" />
              <Image
                className="hero-photo"
                src="/alex-hero-v2.jpg"
                alt="Alex Golimbievsky"
                width={560}
                height={700}
                priority
              />
            </div>
          </div>

          <Reveal className="trust-row" delay="2">
            <span className="tlabel">Currently</span>
            <span className="tmark">ExitStudio</span>
            <span className="tsep" />
            <span className="tmark">YAMU Media</span>
            <span className="tsep" />
            <span className="tmark">Independent advisor</span>
            <span className="tsep" />
            <span>Based in U.S. &middot; 13+ years operating</span>
          </Reveal>
        </div>
      </section>

      {/* Marquee */}
      <Marquee items={MARQUEE_ITEMS} />

      {/* Ventures */}
      <section className="section" id="ventures" style={{ background: "var(--bg-alt)" }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="label">What I Do</span>
            <h2>Three lanes. One operator behind them.</h2>
            <p>
              Not fractional-anything. Not keynote-circuit advice. These are the three places my time and capital actually go.
            </p>
          </Reveal>
          <div className="ventures-portfolio">
            {VENTURES.map((v, i) => (
              <Reveal key={v.name} className={`v-tile ${i === 0 ? "v-feature v-hero" : ""}`} delay={String(i + 1)}>
                <div>
                  <div className="v-num">{String(i + 1).padStart(2, "0")}</div>
                  <div className="v-role">{v.role}</div>
                  <h3>{v.name}</h3>
                  <p className="v-desc">{v.description}</p>
                </div>
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="v-cta">
                  {v.cta} <span>&rarr;</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility */}
      <section className="credibility">
        <div className="wrap">
          <div className="credibility-inner">
            {STATS.map((s) => (
              <CountStat key={s.label} num={s.num} plus={s.plus} label={s.label} prefix={s.prefix} suffix={s.suffix} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about" style={{ background: "var(--ivory-deep)" }}>
        <div className="wrap">
          <div className="about-grid">
            <Reveal className="about-photo-wrap">
              <div className="about-photo-bar" />
              <Image
                className="about-photo"
                src="/alex-tedx.jpg"
                alt="Alex Golimbievsky on stage"
                width={440}
                height={440}
                style={{ objectPosition: "center 30%" }}
              />
            </Reveal>
            <Reveal className="about-body" delay="2">
              <span className="label" style={{ marginBottom: 14, display: "inline-flex" }}>About Alex</span>
              <h2 style={{ marginBottom: 24 }}>An immigrant kid who learned to build by having to.</h2>
              <p>
                I was born in Ukraine. My family moved around a lot, and I spent most of my life bouncing across the U.S. before settling in Tulsa, Oklahoma. That&rsquo;s where the operator instinct comes from. You figure out the system, then you figure out how to move through it.
              </p>
              <p>
                I built and sold a software and product design firm, then ran a turnaround and sold a B2B SaaS platform for more than $20M. Since then I&rsquo;ve advised founders through everything from first-hire panic to nine-figure exits. I&rsquo;ve sat in the CEO chair and I&rsquo;ve sat in the advisor chair, and I think the first one makes the second one better.
              </p>
              <p>
                Today I split my time between ExitStudio (growth partnership), YAMU Media (performance marketing), and a small roster of coaching clients. I take the advisory work seriously because I know what it&rsquo;s like on the other side of the call.
              </p>
              <a href="#testimonials" className="read-more">What people say about working with me &rarr;</a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-white" id="testimonials">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="label">In Their Words</span>
            <h2>Operators, founders, and friends.</h2>
            <p>The people below have hired me, argued with me, and built something better on the other side of it.</p>
          </Reveal>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} className="testi" delay={String((i % 2) + 1)}>
                <div className="testi-stars">&starf; &starf; &starf; &starf; &starf;</div>
                <p className="testi-quote">{t.quote}</p>
                <div className="testi-attr">
                  <div className="testi-avatar">{initials(t.name)}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-title">{t.title}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="wrap">
          <div className="cta-inner">
            <Reveal>
              <span className="label" style={{ color: "var(--gold-bright)" }}>Let&rsquo;s talk</span>
              <h2 style={{ marginTop: 14, color: "var(--ivory)" }}>Got something you&rsquo;re trying to figure out?</h2>
              <p style={{ color: "rgba(245,239,228,0.78)" }}>
                30 minutes on my calendar. No pitch, no deck. Tell me what you&rsquo;re working on and I&rsquo;ll tell you what I&rsquo;d do about it.
              </p>
            </Reveal>
            <Reveal className="cta-btn-wrap" delay="2">
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn cta-big">Book a 30-minute call &rarr;</a>
              <div className="cta-micro">Usually responds within a day</div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
