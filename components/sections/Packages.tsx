"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Sparkles, ChevronDown, Crown, Sprout, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { waPackage } from "@/lib/site";
import { fadeUp, viewportOnce, EASE_OUT } from "@/lib/animations";

/* ------------------------------------------------------------------ */
/* Growth plans — monthly subscriptions                                */
/* ------------------------------------------------------------------ */

type Group = { title: string; items: string[] };

type GrowthPlan = {
  emoji: string;
  icon: typeof Sprout;
  name: string;
  bestFor: string;
  inherits?: string;
  highlights: string[];
  groups: Group[];
  popular?: boolean;
};

const growthPlans: GrowthPlan[] = [
  {
    emoji: "🌱",
    icon: Sprout,
    name: "Starter Growth",
    bestFor: "New businesses and small local businesses.",
    highlights: [
      "Full website management & hosting",
      "Security, backups & monitoring",
      "AI chatbot & WhatsApp integration",
    ],
    groups: [
      {
        title: "Website management",
        items: [
          "Website hosting",
          "Domain renewal management",
          "SSL certificate",
          "Website monitoring",
        ],
      },
      {
        title: "Security",
        items: ["Monthly backup", "Security updates", "Performance monitoring"],
      },
      { title: "Content", items: ["1 content update every month"] },
      {
        title: "Automation",
        items: ["AI chatbot monitoring", "WhatsApp integration"],
      },
      {
        title: "Support",
        items: ["Technical support", "Monthly website health check"],
      },
    ],
  },
  {
    emoji: "📈",
    icon: TrendingUp,
    name: "Business Growth",
    bestFor: "Businesses that want to generate more leads.",
    inherits: "Everything in Starter Growth, plus:",
    popular: true,
    highlights: [
      "Google Business Profile + monthly SEO",
      "Appointment / booking system",
      "Monthly performance report & strategy call",
    ],
    groups: [
      {
        title: "Business visibility",
        items: [
          "Google Business Profile management",
          "Monthly SEO optimisation",
        ],
      },
      {
        title: "Automation",
        items: ["AI chatbot monitoring", "Email automation"],
      },
      {
        title: "Forms & bookings",
        items: ["Appointment / booking system", "WhatsApp integration"],
      },
      {
        title: "Website updates",
        items: ["Up to 2 content updates every month"],
      },
      { title: "Reports", items: ["Monthly performance report"] },
      { title: "Consultation", items: ["Monthly growth strategy call"] },
      { title: "Support", items: ["Priority technical support"] },
    ],
  },
  {
    emoji: "👑",
    icon: Crown,
    name: "Premium Growth",
    bestFor: "Businesses focused on scaling.",
    inherits: "Everything in Business Growth, plus:",
    highlights: [
      "Monthly design refresh (3 updates/month)",
      "Technical + local SEO & conversion optimisation",
      "Same-day priority support & strategy meetings",
    ],
    groups: [
      {
        title: "Continuous improvement",
        items: [
          "Monthly design refresh (3 updates/month)",
          "Gallery updates",
          "Testimonial updates",
        ],
      },
      {
        title: "Advanced SEO",
        items: ["Technical SEO", "Local SEO", "Website optimisation"],
      },
      {
        title: "AI optimisation",
        items: ["AI workflow optimisation", "Advanced automation support"],
      },
      {
        title: "Marketing support",
        items: ["Landing page optimisation", "Conversion optimisation"],
      },
      {
        title: "Automation",
        items: [
          "AI chatbot monitoring",
          "Email automation",
          "Appointment / booking system",
          "WhatsApp integration",
        ],
      },
      {
        title: "Premium service",
        items: [
          "Same-day priority support",
          "Monthly business strategy meeting",
          "Detailed performance reports",
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Fixed build packages — one-time projects                            */
/* ------------------------------------------------------------------ */

const buildPackages = [
  {
    name: "Basic Build",
    who: "For businesses that need a clean, fast, credible presence.",
    features: [
      "Custom-designed website (up to 5 pages)",
      "Mobile-first, fast-loading build",
      "On-page SEO foundations",
      "WhatsApp & contact integration",
      "Launch on your domain",
    ],
  },
  {
    name: "Business Build",
    who: "For brands ready to look premium and convert seriously.",
    features: [
      "Everything in Basic Build",
      "Premium branding & art direction",
      "Advanced animations & interactions",
      "Lead capture & CRM integration",
      "Google Business Profile setup",
      "Conversion tracking & analytics",
    ],
  },
  {
    name: "Premium Build",
    who: "For businesses that want the site competitors screenshot.",
    highlight: true,
    features: [
      "Everything in Business Build",
      "Immersive 3D & scroll storytelling",
      "AI chatbot trained on your business",
      "WhatsApp automation suite",
      "Custom integrations & software",
      "Priority support & post-launch optimisation",
    ],
  },
];

/* ------------------------------------------------------------------ */

function GrowthCard({ plan, index }: { plan: GrowthPlan; index: number }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panelId = useId();

  return (
    <motion.li
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="flex"
    >
      <article
        className={cn(
          "relative flex w-full flex-col rounded-4xl p-8 transition-shadow duration-300 ease-out-strong md:p-10",
          plan.popular
            ? "bg-ink text-paper shadow-lift hover:shadow-glow"
            : "border border-line bg-white shadow-soft hover:shadow-lift"
        )}
      >
        {plan.popular && (
          <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-gradient px-4 py-1.5 text-xs font-semibold text-white shadow-glow">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Most popular
          </span>
        )}

        <p className="text-3xl" aria-hidden>
          {plan.emoji}
        </p>
        <h4 className="mt-3 font-display text-2xl font-bold">{plan.name}</h4>
        <p
          className={cn(
            "mt-1 font-mono text-xs uppercase tracking-widest",
            plan.popular ? "text-iris" : "text-cobalt"
          )}
        >
          Best for
        </p>
        <p
          className={cn(
            "mt-1 text-sm leading-relaxed",
            plan.popular ? "text-paper/80" : "text-ink-muted"
          )}
        >
          {plan.bestFor}
        </p>

        <ul className="mt-6 space-y-3">
          {plan.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-sm">
              <Check
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0",
                  plan.popular ? "text-iris" : "text-cobalt"
                )}
                aria-hidden
              />
              <span className={plan.popular ? "text-paper/85" : "text-ink-muted"}>
                {h}
              </span>
            </li>
          ))}
        </ul>

        {/* Expandable full details */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className={cn(
            "mt-6 flex items-center gap-2 text-sm font-medium transition-colors duration-200",
            plan.popular
              ? "text-paper/70 hover:text-paper"
              : "text-cobalt hover:text-ink"
          )}
        >
          {open ? "Hide full details" : "View full details"}
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200 ease-out-strong",
              open && "rotate-180"
            )}
            aria-hidden
          />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
                transition: { duration: reduce ? 0 : 0.3, ease: EASE_OUT },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: { duration: reduce ? 0 : 0.2, ease: EASE_OUT },
              }}
              className="overflow-hidden"
            >
              {plan.inherits && (
                <p
                  className={cn(
                    "mt-5 text-sm font-semibold",
                    plan.popular ? "text-paper" : "text-ink"
                  )}
                >
                  {plan.inherits}
                </p>
              )}
              <div className="mt-4 space-y-5">
                {plan.groups.map((g) => (
                  <div key={g.title}>
                    <p
                      className={cn(
                        "font-mono text-xs uppercase tracking-widest",
                        plan.popular ? "text-paper/40" : "text-ink-faint"
                      )}
                    >
                      {g.title}
                    </p>
                    <ul className="mt-2 space-y-2">
                      {g.items.map((it) => (
                        <li key={it} className="flex items-start gap-3 text-sm">
                          <Check
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              plan.popular ? "text-iris" : "text-cobalt"
                            )}
                            aria-hidden
                          />
                          <span
                            className={
                              plan.popular ? "text-paper/85" : "text-ink-muted"
                            }
                          >
                            {it}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto pt-8">
          <Button
            href={waPackage(`${plan.name} (monthly plan)`)}
            external
            variant={plan.popular ? "inverse" : "secondary"}
            className="w-full"
          >
            Grow your business
          </Button>
          <p
            className={cn(
              "mt-3 text-center text-xs",
              plan.popular ? "text-paper/40" : "text-ink-faint"
            )}
          >
            Get an exact quote in one WhatsApp message
          </p>
        </div>
      </article>
    </motion.li>
  );
}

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
          description="Monthly growth plans keep your business improving every month. Fixed build packages are one-time projects. Transparent scope either way — no surprise invoices."
          align="center"
        />

        {/* Growth plans — monthly subscriptions */}
        <h3 className="mt-16 text-center font-mono text-eyebrow uppercase text-ink-faint">
          Growth plans · monthly
        </h3>
        <ul className="mx-auto mt-8 grid max-w-6xl items-start gap-5 lg:grid-cols-3">
          {growthPlans.map((p, i) => (
            <GrowthCard key={p.name} plan={p} index={i} />
          ))}
        </ul>

        {/* Fixed build packages — one-time */}
        <h3 className="mt-24 text-center font-mono text-eyebrow uppercase text-ink-faint">
          Fixed build packages · one-time projects
        </h3>
        <ul className="mx-auto mt-8 grid max-w-6xl items-stretch gap-5 lg:grid-cols-3">
          {buildPackages.map((p, i) => (
            <motion.li
              key={p.name}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex"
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
                <h4 className="font-display text-2xl font-bold">{p.name}</h4>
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
                    href={waPackage(`${p.name} (one-time project)`)}
                    external
                    variant={p.highlight ? "inverse" : "secondary"}
                    className="w-full"
                  >
                    Grow your business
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
