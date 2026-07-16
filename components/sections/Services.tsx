"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
} from "lucide-react";
import { services } from "@/lib/content";
import { servicePages } from "@/lib/services-content";

const slugByTitle: Record<string, string> = {
  "Website Development": "website-development",
  "AI Automation": "ai-automation",
  "WhatsApp Automation": "whatsapp-automation",
  SEO: "seo-services",
  "Google Ads": "google-ads",
  "Meta Ads": "meta-ads",
  "Google Business Profile": "google-business-profile",
  "Lead Generation": "lead-generation",
};
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { wa, waMessages } from "@/lib/site";
import { fadeUp, viewportOnce } from "@/lib/animations";

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36"
    >
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          eyebrow="What we do"
          title={["Every lever of growth,", "under one roof."]}
        />
        <Button href={wa(waMessages.services)} external variant="secondary">
          Ask about a service <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>

      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((s, i) => (
          <motion.li
            key={s.title}
            variants={fadeUp}
            custom={i % 4}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <a
              href={s.soon ? undefined : slugByTitle[s.title] ? `/services/${slugByTitle[s.title]}` : "#contact"}
              aria-disabled={s.soon || undefined}
              className="group relative flex h-full flex-col rounded-2.5xl border border-line bg-white p-7 transition-[transform,box-shadow,border-color] duration-300 ease-out-strong hover:-translate-y-1.5 hover:border-transparent hover:shadow-lift motion-reduce:hover:translate-y-0"
            >
              {/* Gradient border sweep on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2.5xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  padding: 1,
                  background:
                    "linear-gradient(120deg,#2742F5,#7C5CFF) border-box",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient-soft text-cobalt transition-transform duration-300 ease-out-strong group-hover:scale-110">
                <s.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {s.blurb}
              </p>
              {s.soon ? (
                <span className="mt-auto pt-5">
                  <span className="rounded-full bg-cream px-3 py-1 font-mono text-xs uppercase tracking-widest text-ink-faint">
                    Coming soon
                  </span>
                </span>
              ) : (
                <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-medium text-cobalt opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  Learn more <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              )}
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
