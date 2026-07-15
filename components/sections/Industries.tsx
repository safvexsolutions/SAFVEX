"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, viewportOnce } from "@/lib/animations";

const industries = [
  { name: "Healthcare", note: "Appointments answered in seconds, not voicemails." },
  { name: "Restaurants", note: "Reservations, menus, and reviews on autopilot." },
  { name: "Real Estate", note: "Every site-visit enquiry qualified automatically." },
  { name: "Education", note: "Admissions follow-up that never forgets a lead." },
  { name: "Retail", note: "Order updates and support without a support team." },
  { name: "Professional Services", note: "A premium presence that wins the retainer." },
  { name: "Manufacturing", note: "Quotes, orders, and ops connected into one system." },
  { name: "Technology", note: "A brand and pipeline that match your product." },
  { name: "Finance", note: "Credible, compliant, and conversion-ready." },
  { name: "Hospitality", note: "Direct bookings for hotels and Airbnb hosts." },
  { name: "Startups", note: "Launch-ready presence that earns investor trust." },
  { name: "Consultants", note: "Authority positioning that fills your calendar." },
];

export default function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36"
    >
      <SectionHeading
        eyebrow="Industries"
        title={["Built for the way", "your industry sells."]}
        align="center"
      />
      <ul className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind, i) => (
          <motion.li
            key={ind.name}
            variants={fadeUp}
            custom={i % 2}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="group rounded-2.5xl border border-line bg-white px-6 py-5 transition-[border-color,box-shadow] duration-300 ease-out-strong hover:border-iris/40 hover:shadow-soft"
          >
            <p className="font-display text-lg font-semibold text-ink">
              {ind.name}
            </p>
            <p className="mt-1 text-sm text-ink-muted">{ind.note}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
