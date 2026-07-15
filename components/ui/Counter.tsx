"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface Props {
  to: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

/** Scroll-triggered count-up. Renders final value for reduced motion/SSR. */
export default function Counter({ to, suffix = "", prefix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const obj = { n: 0 };
    const tween = gsap.to(obj, {
      n: to,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(obj.n).toLocaleString()}${suffix}`;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [to, suffix, prefix]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {to.toLocaleString()}
      {suffix}
    </span>
  );
}
