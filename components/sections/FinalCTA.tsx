"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { wa, waMessages } from "@/lib/site";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const rootRef = useRef<HTMLElement>(null);

  // Slow parallax drift on the ambient glow
  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-glow",
        { yPercent: 25 },
        {
          yPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
      gsap.to(".cta-line > span", {
        y: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 75%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-ink py-32 text-paper md:py-44"
    >
      <div
        aria-hidden
        className="cta-glow absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gradient opacity-20 blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center md:px-8">
        <p className="font-mono text-eyebrow uppercase text-paper/40">
          The next step
        </p>
        <h2
          id="final-cta-heading"
          className="mt-6 font-display text-display-lg font-bold"
        >
          <span className="reveal-line cta-line">
            <span>Ready to build</span>
          </span>
          <span className="reveal-line cta-line">
            <span>
              <span className="text-gradient">what’s next?</span>
            </span>
          </span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg text-paper/60">
          Get a free business analysis. We’ll show you exactly where your
          business is losing time and customers — and the system that fixes it.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/free-business-analysis" variant="inverse" size="lg">
            Get my free business analysis <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
          <Button
            href={wa(waMessages.finalCta)}
            external
            variant="whatsapp"
            size="lg"
          >
            WhatsApp us now
          </Button>
        </div>
      </div>
    </section>
  );
}
