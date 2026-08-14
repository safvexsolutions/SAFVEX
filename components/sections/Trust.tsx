"use client";

import { motion } from "framer-motion";
import Counter from "@/components/ui/Counter";
import { fadeUp, viewportOnce } from "@/lib/animations";

const clients = [
  "Novacare Clinics",
  "Aurum Realty",
  "Spice Route",
  "Vertex Academy",
  "Meridian Legal",
  "Halo Fitness",
  "Craft & Co.",
  "Zenith Motors",
];

const stats = [
  { value: 40, suffix: "+", label: "Projects delivered" },
  { value: 3, suffix: "×", label: "Average lead growth" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export default function Trust() {
  return (
    <section id="trust" aria-label="Trusted by" className="border-y hairline bg-cream/60">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
            Trusted digital solutions for businesses ready to grow
          </h2>
          <p className="mt-4 leading-relaxed text-ink-muted">
Safvex is an AI automation and web development agency based in
            Nagpur, India, serving clients worldwide since 2026. Across 40+
            delivered projects, Safvex clients see an average 3&times;
            increase in qualified leads and a 98% client retention rate,
            measured over each client&rsquo;s first 90 days post-launch.
            Recent results include a 3.4&times; increase in bookings for
            Abbey Developers within one quarter of automating WhatsApp
            enquiries, and a 62% reduction in cost-per-lead for Aurum Realty.
          </p>
        </div>

        {/* Logo marquee — linear motion, pauses for reduced-motion via CSS */}
        <div
          className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
          aria-hidden
        >
          <div className="flex w-max animate-marquee gap-14 motion-reduce:animate-none">
            {[...clients, ...clients].map((c, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-lg font-semibold text-ink/30 transition-colors duration-300 hover:text-ink/70"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-6 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <dt className="order-2 mt-2 block text-xs text-ink-faint md:text-sm">
                {s.label}
              </dt>
              <dd className="order-1 font-display text-3xl font-bold text-ink md:text-4xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
