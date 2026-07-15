"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Film,
  ScrollText,
  MousePointer2,
  Sparkles,
  Gauge,
  Search,
  Plug,
  Headphones,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, viewportOnce } from "@/lib/animations";

const features = [
  { icon: Palette, title: "Custom design", note: "Zero templates. A visual identity that's only yours." },
  { icon: Film, title: "Advanced GSAP", note: "Cinematic, scroll-driven motion — like this page." },
  { icon: ScrollText, title: "Scroll storytelling", note: "Sections that unfold your pitch as visitors move." },
  { icon: MousePointer2, title: "Interactive experiences", note: "3D and cursor-aware moments where they earn their place." },
  { icon: Sparkles, title: "Premium animations", note: "Every hover, press, and reveal tuned by hand." },
  { icon: Gauge, title: "Performance optimisation", note: "90+ Lighthouse. Speed is part of the brand." },
  { icon: Search, title: "SEO engineering", note: "Schema, metadata, and structure built in from day one." },
  { icon: Plug, title: "Custom integrations", note: "CRM, WhatsApp, payments — wired into one system." },
  { icon: Headphones, title: "Priority support", note: "Direct line to the team that built it." },
];

/** What Premium clients receive — demonstrated by the page they’re on. */
export default function PremiumShowcase() {
  return (
    <section
      id="premium"
      aria-labelledby="premium-heading"
      className="bg-ink-radial py-28 text-paper md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          dark
          eyebrow="The Premium experience"
          title={["This website is", "the demo."]}
          description="Everything you're seeing — the motion, the 3D field, the speed — is what Premium clients receive. Here's what's inside."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-4xl border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.li
              key={f.title}
              variants={fadeUp}
              custom={i % 3}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="group bg-ink p-8 transition-colors duration-300 hover:bg-ink-soft"
            >
              <f.icon
                className="h-5 w-5 text-iris transition-transform duration-300 ease-out-strong group-hover:scale-110"
                aria-hidden
              />
              <h3 className="mt-4 font-display text-lg font-semibold">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/60">
                {f.note}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
