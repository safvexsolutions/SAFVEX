"use client";

import { useRef, useEffect, type ReactNode, type ElementType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
}

/**
 * Masked line reveal. Wrap each visual line in <Reveal.Line>, or wrap a
 * whole block in <Reveal> for a fade+rise on scroll.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const spans = el.querySelectorAll(".reveal-line > span");
    const targets = spans.length ? spans : el;

    const ctx = gsap.context(() => {
      if (spans.length) {
        gsap.to(targets, {
          y: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.08,
          delay,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      } else {
        gsap.fromTo(
          targets,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {children}
    </Tag>
  );
}

export function Line({ children }: { children: ReactNode }) {
  return (
    <span className="reveal-line">
      <span>{children}</span>
    </span>
  );
}
