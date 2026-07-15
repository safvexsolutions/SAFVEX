"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, viewportOnce } from "@/lib/animations";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "A deep-dive call on your goals, customers, and where revenue is leaking today.",
  },
  {
    n: "02",
    title: "Strategy",
    body: "You get a written plan: what we will build, what it will do, and how we will measure it.",
  },
  {
    n: "03",
    title: "Design",
    body: "A premium visual direction shaped around your brand — reviewed with you before a line of code.",
  },
  {
    n: "04",
    title: "Develop",
    body: "Clean, fast, scalable engineering — with a live preview link from week one.",
  },
  {
    n: "05",
    title: "Launch",
    body: "Tested on real devices, wired to analytics, and switched on with zero downtime.",
  },
  {
    n: "06",
    title: "Grow",
    body: "Monthly reporting and continuous optimisation. The system compounds.",
  },
];

/**
 * The signature gradient line draws itself down the timeline as the
 * visitor scrolls — order made visible.
 */
export default function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ".process-track",
            start: "top 70%",
            end: "bottom 55%",
            scrub: 0.4,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="process"
      aria-labelledby="process-heading"
      className="bg-cream/60 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Process"
          title={["Six steps.", "Zero guesswork."]}
        />

        <div className="process-track relative mx-auto mt-16 max-w-2xl">
          {/* Track + animated gradient line */}
          <div
            aria-hidden
            className="absolute bottom-4 left-[7px] top-4 w-px bg-ink/10"
          />
          <div
            aria-hidden
            className="process-line absolute bottom-4 left-[6px] top-4 w-[3px] rounded-full bg-brand-gradient"
          />

          <ol className="space-y-14">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                variants={fadeUp}
                custom={i * 0.5}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative pl-12"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-iris bg-paper"
                />
                <p className="font-mono text-xs text-ink-faint">{s.n}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-md leading-relaxed text-ink-muted">
                  {s.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
