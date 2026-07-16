import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Button from "@/components/ui/Button";
import Reveal, { Line } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { GraduationCap, Cog, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Safvex is a business growth company combining intelligent technology with strategic thinking. Meet the team helping businesses grow smarter.",
  alternates: { canonical: "/about/" },
};

const philosophy = [
  { buy: "credibility", not: "websites" },
  { buy: "saved time", not: "automation" },
  { buy: "visibility", not: "SEO" },
  { buy: "customers", not: "marketing" },
  { buy: "growth", not: "technology" },
];

const values = [
  { title: "Technology should solve problems", note: "If it doesn't move a business metric, we don't build it." },
  { title: "Design should create trust", note: "Your website is your first salesperson. It should look the part." },
  { title: "Automation should save time", note: "Hours back every week — measured, not promised." },
  { title: "Marketing should generate measurable growth", note: "Every rupee tracked from click to customer." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* Story */}
        <section className="mx-auto max-w-7xl px-5 pb-24 pt-40 md:px-8">
          <p className="font-mono text-eyebrow uppercase text-ink-faint">
            About Safvex
          </p>
          <Reveal
            as="h1"
            className="mt-6 max-w-4xl font-display text-display-lg font-bold text-ink"
          >
            <Line>We&rsquo;re not a web agency.</Line>
            <Line>
              We&rsquo;re a{" "}
              <span className="text-gradient">business growth company.</span>
            </Line>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <Reveal as="p" className="text-lg leading-relaxed text-ink-muted">
              Safvex combines intelligent technology with strategic thinking to
              help businesses grow faster. Websites, AI automation, and
              marketing are our tools — but they&rsquo;re never the point. The
              point is more customers, saved time, and a business that runs
              smoother than it did last quarter.
            </Reveal>
            <Reveal
              as="p"
              delay={0.1}
              className="text-lg leading-relaxed text-ink-muted"
            >
              Our mission: help businesses grow through intelligent automation,
              high-performance websites, and strategic digital solutions. Our
              vision: to become one of the most trusted global digital growth
              companies — one long-term client partnership at a time.
            </Reveal>
          </div>
        </section>

        {/* Philosophy — the "businesses don't buy X" manifesto */}
        <section
          aria-label="Our philosophy"
          className="bg-ink-radial py-24 text-paper md:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="font-mono text-eyebrow uppercase text-paper/40">
              Our philosophy
            </p>
            <ul className="mt-10 divide-y divide-line-dark">
              {philosophy.map((p) => (
                <li
                  key={p.buy}
                  className="group flex flex-wrap items-baseline gap-x-3 py-6"
                >
                  <span className="font-display text-2xl font-medium text-paper/40 line-through decoration-paper/25 md:text-3xl">
                    Businesses don&rsquo;t buy {p.not}.
                  </span>
                  <span className="font-display text-2xl font-semibold md:text-3xl">
                    They buy <span className="text-gradient">{p.buy}.</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-xl text-paper/60">
              Every recommendation, design, and strategy we make starts from
              that truth: outcomes before features. Always.
            </p>
          </div>
        </section>

        {/* Founder */}
        <section
          aria-labelledby="founder-heading"
          className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr,1.1fr]">
            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-4xl bg-brand-gradient opacity-15 blur-2xl"
              />
              <div className="zoom-media group relative overflow-hidden rounded-4xl shadow-lift">
                <Image
                  src={site.founder.photo}
                  alt={`${site.founder.name} — ${site.founder.role}`}
                  width={800}
                  height={1180}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </div>
            <div>
              <p className="font-mono text-eyebrow uppercase text-ink-faint">
                Leadership
              </p>
              <h2
                id="founder-heading"
                className="mt-5 font-display text-display-md font-semibold text-ink"
              >
                {site.founder.name}
              </h2>
              <p className="mt-2 text-lg font-medium text-cobalt">
                {site.founder.role}
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                {site.founder.bio}
              </p>
              <ul className="mt-8 flex flex-wrap gap-3">
                <li className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-muted">
                  <Cog className="h-4 w-4 text-cobalt" aria-hidden />
                  Engineering graduate
                </li>
                <li className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-muted">
                  <GraduationCap className="h-4 w-4 text-iris" aria-hidden />
                  MBA (pursuing)
                </li>
              </ul>
              <div className="mt-10">
                <Button href="/free-business-analysis">
                  Book a free business analysis{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section aria-label="Our values" className="bg-cream/60 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="font-mono text-eyebrow uppercase text-ink-faint">
              What we believe
            </p>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {values.map((v) => (
                <li
                  key={v.title}
                  className="rounded-2.5xl bg-white p-8 shadow-soft"
                >
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-ink-muted">{v.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
