"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  // Gentle parallax on the card stack
  useEffect(() => {
    const el = rootRef.current;
    if (
      !el ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(min-width: 1024px)").matches
    )
      return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-card").forEach((card, i) => {
        gsap.to(card, {
          yPercent: (i + 1) * -8,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36"
    >
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="About Safvex"
            title={["We build the systems", "behind serious growth."]}
          />
          <Reveal
            as="p"
            delay={0.1}
            className="mt-8 max-w-lg text-lg leading-relaxed text-ink-muted"
          >
            Safvex exists for one reason: most businesses lose revenue to slow
            replies, forgettable websites, and manual busywork. We replace all
            three with a system — a premium web presence, AI that responds in
            seconds, and automation that never takes a day off.
          </Reveal>
          <Reveal
            as="p"
            delay={0.2}
            className="mt-5 max-w-lg text-lg leading-relaxed text-ink-muted"
          >
            One partner. One system. Measurable growth.
          </Reveal>
        </div>

        {/* Parallax stat cards in place of a stock photo */}
        <div className="relative h-[420px]" aria-hidden>
          <div className="about-card absolute left-0 top-6 w-64 rounded-2.5xl bg-white p-6 shadow-soft">
            <p className="font-mono text-xs text-ink-faint">RESPONSE TIME</p>
            <p className="mt-2 font-display text-4xl font-bold text-ink">
              8 sec
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              AI replies to every enquiry
            </p>
          </div>
          <div className="about-card absolute right-0 top-32 w-64 rounded-2.5xl bg-ink p-6 text-paper shadow-lift">
            <p className="font-mono text-xs text-paper/50">AFTER-HOURS LEADS</p>
            <p className="mt-2 font-display text-4xl font-bold">41%</p>
            <p className="mt-1 text-sm text-paper/60">
              captured while owners sleep
            </p>
          </div>
          <div className="about-card absolute bottom-0 left-10 w-64 rounded-2.5xl bg-brand-gradient p-6 text-white shadow-glow">
            <p className="font-mono text-xs text-white/70">HOURS SAVED</p>
            <p className="mt-2 font-display text-4xl font-bold">120+/mo</p>
            <p className="mt-1 text-sm text-white/80">
              of manual work, automated
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
