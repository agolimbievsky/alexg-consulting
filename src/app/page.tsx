import Image from "next/image";
import { testimonials } from "@/content/testimonials";
import { ventures } from "@/content/ventures";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="hero-stagger">
              <p className="label mb-4">Coach. Consultant. Operator. Builder.</p>
              <h1 className="font-heading text-navy font-bold leading-tight text-4xl md:text-5xl lg:text-6xl">
                I build businesses, scale teams, and help founders win.
              </h1>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed max-w-lg">
                Partner at ExitStudio and YAMU Media. I work alongside founders
                and operators to turn strong products into scalable businesses
                through performance marketing, venture partnerships, and
                hands-on advisory.
              </p>
              <a
                href="https://calendly.com/agolimbievsky/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 bg-navy-cta text-white font-medium px-8 py-3.5 rounded-full hover:bg-navy-hover transition-colors text-base"
              >
                Book a Call
              </a>
            </div>

            <div className="hidden md:flex justify-center">
              <Image
                src="/alex-hero.jpg"
                alt="Alex Golimbievsky"
                width={480}
                height={640}
                className="rounded-2xl object-cover w-80 h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ventures */}
      <section id="ventures" className="bg-bg-alt">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <p className="label mb-3">What I Do</p>
          <h2 className="font-heading text-navy font-semibold text-3xl md:text-4xl">
            Three lanes, one mission.
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl">
            Everything I do is built around one idea: help great founders turn
            their vision into a business that works without them.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {ventures.map((venture) => (
              <div
                key={venture.name}
                className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <h3 className="font-heading text-navy font-semibold text-xl">
                  {venture.name}
                </h3>
                <p className="mt-3 text-text-secondary text-sm leading-relaxed">
                  {venture.description}
                </p>
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 text-navy-light font-medium text-sm hover:text-navy transition-colors"
                >
                  {venture.cta} &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility Strip */}
      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-[1200px] px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10+", label: "Years Operating" },
              { number: "50+", label: "Founders Advised" },
              { number: "3", label: "Active Ventures" },
              { number: "100%", label: "Operator, Not Guru" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-navy font-bold text-3xl md:text-4xl">
                  {stat.number}
                </p>
                <p className="mt-1 text-text-secondary text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section id="about" className="bg-bg-alt">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="max-w-3xl">
            <p className="label mb-3">About</p>
            <h2 className="font-heading text-navy font-semibold text-3xl md:text-4xl">
              Built from scratch. More than once.
            </h2>
            <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
              <p>
                I came to the U.S. from Ukraine as a kid with nothing and
                learned early that building something from zero is the hardest
                and most rewarding thing you can do. I&apos;ve started
                companies, failed at some, recovered, and kept building.
              </p>
              <p>
                Today I&apos;m a partner at ExitStudio, where we invest in and
                scale proven businesses, and at YAMU Media, a performance
                marketing agency that finds winning ads for a living. I also
                coach and consult with founders 1:1 on product strategy, growth,
                and operational excellence.
              </p>
              <p>
                I&apos;m direct, I care deeply, and I only work with people I
                believe in. If that sounds like your kind of partner, let&apos;s
                talk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <p className="label mb-3">What People Say</p>
          <h2 className="font-heading text-navy font-semibold text-3xl md:text-4xl">
            Real results from real people.
          </h2>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-bg rounded-xl p-8 border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-navy leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4">
                  <p className="font-heading font-semibold text-navy text-sm">
                    {t.name}
                  </p>
                  <p className="text-text-secondary text-xs">{t.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy-cta">
        <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
          <h2 className="font-heading text-white font-semibold text-3xl md:text-4xl">
            Let&apos;s connect.
          </h2>
          <p className="mt-4 text-white/70 max-w-lg mx-auto">
            Whether you&apos;re looking for a growth partner, marketing
            firepower, or a sounding board for your next big move, I&apos;d love
            to hear what you&apos;re building.
          </p>
          <a
            href="https://calendly.com/agolimbievsky/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-white text-navy-cta font-semibold px-8 py-3.5 rounded-full hover:bg-bg transition-colors text-base"
          >
            Book a 30-Minute Call
          </a>
        </div>
      </section>
    </>
  );
}
