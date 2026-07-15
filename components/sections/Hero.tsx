"use client";

import dynamic from "next/dynamic";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { wa, waMessages } from "@/lib/site";
import { EASE_OUT } from "@/lib/animations";

// 3D loads after LCP, never blocks it. Static gradient fallback beneath.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [showScene, setShowScene] = useState(false);

  // Mount the 3D field only after the intro and first paint are done, so
  // parsing three.js never blocks the entrance animations.
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setShowScene(true), 1300);
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-line > span", {
        y: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.09,
        delay: 0.55, // after the page veil clears
      });
      gsap.fromTo(
        ".hero-fade",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          delay: 1.05,
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Ambient backdrop: soft brand wash + 3D field */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_20%,rgba(124,92,255,0.10),transparent_60%),radial-gradient(60%_50%_at_15%_80%,rgba(39,66,245,0.08),transparent_60%)]"
      />
      {!reduce && showScene && (
        <div
          className="absolute inset-0 hidden animate-[preloader-fade_1.2s_ease_forwards] opacity-0 md:block"
          aria-hidden
        >
          <HeroScene />
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-36 md:px-8">
        <p className="hero-fade font-mono text-eyebrow uppercase text-ink-faint opacity-0">
          AI Automation • Websites • Digital Growth
        </p>

        <h1 className="mt-6 font-display text-display-xl font-bold text-ink">
          <span className="reveal-line hero-line">
            <span>Helping businesses</span>
          </span>
          <span className="reveal-line hero-line">
            <span>
              grow <span className="text-gradient">smarter.</span>
            </span>
          </span>
        </h1>

        <p className="hero-fade mt-8 max-w-xl text-lg leading-relaxed text-ink-muted opacity-0 md:text-xl">
          We help businesses attract more customers, automate repetitive work,
          and build a stronger digital presence — through intelligent AI
          automation, high-performance websites, and growth-focused digital
          solutions.
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center gap-4 opacity-0">
          <Button href="#contact" size="lg">
            Start your project
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-out-strong group-hover/btn:translate-x-1"
              aria-hidden
            />
          </Button>
          <Button href="#services" variant="secondary" size="lg">
            Explore our services
          </Button>
        </div>

        <motion.a
          href="#trust"
          aria-label="Scroll to explore"
          className="hero-fade absolute bottom-10 left-5 hidden items-center gap-3 text-sm text-ink-faint opacity-0 md:left-8 lg:flex"
          whileHover={reduce ? undefined : { y: 3 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10">
            <ArrowDown className="h-4 w-4" aria-hidden />
          </span>
          Scroll to explore
        </motion.a>
      </div>
    </section>
  );
}
