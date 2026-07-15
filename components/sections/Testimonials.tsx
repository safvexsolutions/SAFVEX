"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { EASE_OUT } from "@/lib/animations";

const testimonials = [
  {
    quote:
      "Our WhatsApp used to go unanswered after 7pm. Now every enquiry gets a reply in seconds — bookings tripled in the first quarter.",
    name: "Dr. Ananya Kulkarni",
    role: "Founder, Novacare Clinics",
    result: "3.4× bookings",
  },
  {
    quote:
      "The website Safvex built doesn't look like an agency site — it looks like a brand. Clients mention it before we've even pitched.",
    name: "Rohan Mehta",
    role: "Director, Aurum Realty",
    result: "62% lower cost per lead",
  },
  {
    quote:
      "I got my evenings back. Order updates, review requests, support — the automation just handles it. I check one dashboard.",
    name: "Sara Fernandes",
    role: "Founder, Craft & Co.",
    result: "120+ hours saved monthly",
  },
  {
    quote:
      "They killed one of their own ad campaigns because it wasn't converting. That's when I knew this was a different kind of agency.",
    name: "Vikram Shah",
    role: "CEO, Vertex Academy",
    result: "ROI-positive in month two",
  },
];

const AUTO_MS = 6000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const dir = useRef(1);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => {
      dir.current = 1;
      setIndex((i) => (i + 1) % testimonials.length);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [paused, reduce]);

  const go = (d: number) => {
    dir.current = d;
    setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  };

  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <SectionHeading
        eyebrow="Testimonials"
        title={["What owners say", "after the system ships."]}
        align="center"
      />

      <div className="relative mx-auto mt-14 max-w-3xl">
        <div
          className="relative min-h-[300px] overflow-hidden rounded-4xl border border-line bg-white p-8 shadow-soft md:p-12"
          aria-live="polite"
        >
          <Quote
            className="h-8 w-8 text-iris/40"
            aria-hidden
            strokeWidth={1.5}
          />
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, x: reduce ? 0 : 28 * dir.current }}
              animate={{
                opacity: 1,
                x: 0,
                transition: { duration: 0.45, ease: EASE_OUT },
              }}
              exit={{
                opacity: 0,
                x: reduce ? 0 : -20 * dir.current,
                transition: { duration: 0.2, ease: EASE_OUT },
              }}
              drag={reduce ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              <blockquote className="mt-6 font-display text-xl font-medium leading-snug text-ink md:text-2xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-sm text-ink-muted">{t.role}</p>
                </div>
                <span className="rounded-full bg-brand-gradient-soft px-4 py-1.5 font-mono text-xs text-cobalt">
                  {t.result}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2" role="tablist" aria-label="Testimonials">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => {
                  dir.current = i > index ? 1 : -1;
                  setIndex(i);
                }}
                className={`h-2 rounded-full transition-all duration-300 ease-out-strong ${
                  i === index ? "w-8 bg-ink" : "w-2 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 transition-colors duration-200 hover:border-ink/40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 transition-colors duration-200 hover:border-ink/40"
            >
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
