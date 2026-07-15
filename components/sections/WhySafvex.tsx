"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    k: "Speed",
    title: "Live in weeks, not quarters.",
    body: "Most agencies schedule meetings. We ship. Your system is designed, built, and generating leads while others are still writing proposals.",
  },
  {
    k: "ROI",
    title: "Every rupee is accountable.",
    body: "We track every click, call, and conversation back to revenue. If a channel doesn't pay for itself, we kill it — even if it's ours.",
  },
  {
    k: "AI-first",
    title: "Automation is the default.",
    body: "We don't bolt AI on at the end. Every system we build starts with the question: what should never require a human again?",
  },
  {
    k: "One partner",
    title: "One team owns the outcome.",
    body: "Website, ads, automation, SEO — one team, one strategy, one number to call. No finger-pointing between vendors.",
  },
];

/**
 * Pinned scroll story on ink. The section holds while each reason takes the
 * stage — the page’s one deliberately slow, cinematic moment. Falls back to
 * a simple stacked list for reduced motion and mobile.
 */
export default function WhySafvex() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (reduce || !isDesktop) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".why-panel");
      const dots = gsap.utils.toArray<HTMLElement>(".why-dot");

      gsap.set(panels.slice(1), { opacity: 0, y: 40 });
      gsap.set(dots[0], { backgroundColor: "#7C5CFF" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: `+=${panels.length * 90}%`,
          pin: true,
          scrub: 0.5,
        },
      });

      panels.forEach((panel, i) => {
        if (i === 0) return;
        tl.to(panels[i - 1], { opacity: 0, y: -40, duration: 0.4 })
          .to(dots[i - 1], { backgroundColor: "rgba(250,250,247,0.2)", duration: 0.2 }, "<")
          .to(panel, { opacity: 1, y: 0, duration: 0.4 })
          .to(dots[i], { backgroundColor: "#7C5CFF", duration: 0.2 }, "<")
          .to({}, { duration: 0.35 }); // hold
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="why"
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-ink-radial text-paper"
    >
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 py-28 md:px-8">
        <p className="font-mono text-eyebrow uppercase text-paper/40">
          Why Safvex
        </p>
        <h2
          id="why-heading"
          className="mt-5 font-display text-display-md font-semibold"
        >
          Most agencies sell services.
          <br />
          <span className="text-gradient">We sell outcomes.</span>
        </h2>

        {/* Desktop: pinned stage. Mobile / reduced motion: stacked list. */}
        <div className="relative mt-16 hidden min-h-[300px] lg:block">
          {reasons.map((r) => (
            <article
              key={r.k}
              className="why-panel absolute inset-x-0 top-0 max-w-3xl"
            >
              <p className="font-mono text-sm uppercase tracking-widest text-iris">
                {r.k}
              </p>
              <h3 className="mt-4 font-display text-display-lg font-semibold">
                {r.title}
              </h3>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
                {r.body}
              </p>
            </article>
          ))}
          <div
            className="absolute bottom-0 right-0 flex gap-3"
            aria-hidden
          >
            {reasons.map((r) => (
              <span
                key={r.k}
                className="why-dot h-2 w-2 rounded-full bg-paper/20"
              />
            ))}
          </div>
        </div>

        <div className="mt-14 space-y-14 lg:hidden">
          {reasons.map((r) => (
            <article key={r.k}>
              <p className="font-mono text-sm uppercase tracking-widest text-iris">
                {r.k}
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold">
                {r.title}
              </h3>
              <p className="mt-4 leading-relaxed text-paper/70">{r.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
