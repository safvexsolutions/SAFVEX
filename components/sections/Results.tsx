"use client";

import { motion } from "framer-motion";
import {
  Magnet,
  Timer,
  HeartHandshake,
  BadgeCheck,
  Eye,
  Workflow,
  TrendingUp,
  Sprout,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, viewportOnce } from "@/lib/animations";

const outcomes = [
  {
    icon: Magnet,
    title: "Generate more qualified leads",
    note: "Systems that fill your pipeline with people ready to buy.",
  },
  {
    icon: Timer,
    title: "Save time through intelligent automation",
    note: "Repetitive work handled by AI, so your team does what matters.",
  },
  {
    icon: HeartHandshake,
    title: "Improve customer experience",
    note: "Every enquiry answered in seconds — day and night.",
  },
  {
    icon: BadgeCheck,
    title: "Build stronger brand credibility",
    note: "A digital presence that makes premium clients trust you first.",
  },
  {
    icon: Eye,
    title: "Increase online visibility",
    note: "Be found by the customers already searching for you.",
  },
  {
    icon: Workflow,
    title: "Streamline business operations",
    note: "CRM, bookings, and follow-ups connected into one quiet system.",
  },
  {
    icon: TrendingUp,
    title: "Convert more visitors into customers",
    note: "Design and copy engineered around one job: conversion.",
  },
  {
    icon: Sprout,
    title: "Create sustainable long-term growth",
    note: "Assets that compound — not campaigns that expire.",
  },
];

export default function Results() {
  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="bg-cream/60 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Results"
          title={["Outcomes, not deliverables."]}
          description="Businesses don’t buy websites or automation — they buy growth, saved time, and customers. Here’s what working with Safvex is designed to produce."
        />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((o, i) => (
            <motion.li
              key={o.title}
              variants={fadeUp}
              custom={i % 4}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="group rounded-2.5xl bg-white p-7 shadow-soft transition-[transform,box-shadow] duration-300 ease-out-strong hover:-translate-y-1.5 hover:shadow-lift motion-reduce:hover:translate-y-0"
            >
              <o.icon
                className="h-5 w-5 text-cobalt transition-transform duration-300 ease-out-strong group-hover:scale-110"
                aria-hidden
              />
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">
                {o.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {o.note}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
