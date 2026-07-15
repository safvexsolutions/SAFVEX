"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, viewportOnce } from "@/lib/animations";

/**
 * Project cards use crafted gradient "cover art" instead of stock imagery —
 * swap the `art` classes for real <Image> screenshots as projects go live.
 */
const projects = [
  {
    title: "Novacare Clinics",
    kind: "Website + WhatsApp Automation",
    art: "from-[#DCE4FF] via-[#EDE9FF] to-[#FAFAF7]",
    accent: "#2742F5",
    stat: "3.4× bookings",
  },
  {
    title: "Aurum Realty",
    kind: "Premium Website + Google Ads",
    art: "from-[#0B0B12] via-[#1B1B33] to-[#2742F5]",
    accent: "#7C5CFF",
    stat: "62% cheaper leads",
    dark: true,
  },
  {
    title: "Craft & Co.",
    kind: "E-commerce Automation Suite",
    art: "from-[#FFE9E1] via-[#FFF4EF] to-[#FAFAF7]",
    accent: "#FF6B4A",
    stat: "120+ hrs saved / mo",
  },
  {
    title: "Vertex Academy",
    kind: "Lead Generation System",
    art: "from-[#E4E9FF] via-[#F2EFFF] to-[#FAFAF7]",
    accent: "#2742F5",
    stat: "ROI-positive in 60 days",
  },
];

export default function Portfolio() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36"
    >
      <SectionHeading
        eyebrow="Selected work"
        title={["Systems in the wild."]}
      />

      <ul className="mt-16 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.li
            key={p.title}
            variants={fadeUp}
            custom={i % 2}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="group"
          >
            <article className="overflow-hidden rounded-4xl border border-line bg-white shadow-soft transition-shadow duration-300 ease-out-strong hover:shadow-lift">
              {/* Cover — zooms on hover via .zoom-media */}
              <div className="zoom-media relative aspect-[16/10] overflow-hidden">
                <div
                  className={`zoom-target absolute inset-0 bg-gradient-to-br ${p.art}`}
                  aria-hidden
                >
                  {/* Abstract composition standing in for a screenshot */}
                  <div
                    className="absolute left-8 top-8 h-3 w-24 rounded-full opacity-70"
                    style={{ background: p.accent }}
                  />
                  <div
                    className={`absolute left-8 top-16 h-2 w-40 rounded-full ${p.dark ? "bg-white/30" : "bg-ink/10"}`}
                  />
                  <div
                    className={`absolute left-8 top-[5.5rem] h-2 w-32 rounded-full ${p.dark ? "bg-white/20" : "bg-ink/[0.07]"}`}
                  />
                  <div
                    className={`absolute bottom-8 right-8 h-24 w-36 rounded-2xl ${p.dark ? "bg-white/10" : "bg-white/70"} shadow-soft backdrop-blur`}
                  />
                </div>
                <span className="absolute right-5 top-5 rounded-full bg-white/85 px-3.5 py-1.5 font-mono text-xs text-ink shadow-soft backdrop-blur">
                  {p.stat}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-7">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{p.kind}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/40"
                    aria-label={`Live preview of ${p.title}`}
                  >
                    Live preview <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors duration-200 hover:bg-ink-soft"
                    aria-label={`Case study for ${p.title}`}
                  >
                    Case study <FileText className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
