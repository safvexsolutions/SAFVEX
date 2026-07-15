"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { wa, waMessages } from "@/lib/site";
import { fadeUp, viewportOnce } from "@/lib/animations";

const packages = [
  {
    name: "Basic",
    who: "For businesses that need a clean, fast, credible presence.",
    features: [
      "Custom-designed website (up to 5 pages)",
      "Mobile-first, fast-loading build",
      "On-page SEO foundations",
      "WhatsApp & contact integration",
      "Launch on your domain",
    ],
    cta: "Start with Basic",
  },
  {
    name: "Business",
    who: "For brands ready to look premium and convert seriously.",
    features: [
      "Everything in Basic",
      "Premium branding & art direction",
      "Advanced animations & interactions",
      "Lead capture & CRM integration",
      "Google Business Profile setup",
      "Conversion tracking & analytics",
    ],
    cta: "Choose Business",
  },
  {
    name: "Premium",
    who: "For businesses that want the site competitors screenshot.",
    highlight: true,
    features: [
      "Everything in Business",
      "Immersive 3D & scroll storytelling",
      "AI chatbot trained on your business",
      "WhatsApp automation suite",
      "Custom integrations & software",
      "Priority support & monthly optimisation",
    ],
    cta: "Go Premium",
  },
];

export default function Packages() {
  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="bg-cream/60 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Packages"
          title={["Pick the level.", "We handle the rest."]}
          description="Transparent scope, fixed deliverables, no surprise invoices. Every package ships with our conversion-first process."
          align="center"
        />

        <ul className="mx-auto mt-16 grid max-w-6xl items-stretch gap-5 lg:grid-cols-3">
          {packages.map((p, i) => (
            <motion.li
              key={p.name}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className={cn("flex", p.highlight && "lg:-my-4")}
            >
              <article
                className={cn(
                  "relative flex w-full flex-col rounded-4xl p-8 transition-[transform,box-shadow] duration-300 ease-out-strong hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 md:p-10",
                  p.highlight
                    ? "bg-ink text-paper shadow-lift hover:shadow-glow"
                    : "border border-line bg-white shadow-soft hover:shadow-lift"
                )}
              >
                {p.highlight && (
                  <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-gradient px-4 py-1.5 text-xs font-semibold text-white shadow-glow">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden /> Most value
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    p.highlight ? "text-paper/60" : "text-ink-muted"
                  )}
                >
                  {p.who}
                </p>
                <p
                  className={cn(
                    "mt-6 font-mono text-xs uppercase tracking-widest",
                    p.highlight ? "text-paper/40" : "text-ink-faint"
                  )}
                >
                  Includes
                </p>
                <ul className="mt-4 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          p.highlight ? "text-iris" : "text-cobalt"
                        )}
                        aria-hidden
                      />
                      <span
                        className={
                          p.highlight ? "text-paper/85" : "text-ink-muted"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button
                    href={wa(waMessages.packages(p.name))}
                    external
                    variant={p.highlight ? "inverse" : "secondary"}
                    className="w-full"
                  >
                    {p.cta}
                  </Button>
                  <p
                    className={cn(
                      "mt-3 text-center text-xs",
                      p.highlight ? "text-paper/40" : "text-ink-faint"
                    )}
                  >
                    Get an exact quote in one WhatsApp message
                  </p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
