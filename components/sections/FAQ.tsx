"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";

export const faqs = [
  {
    q: "How long does a project take?",
    a: "Basic websites ship in 2–3 weeks. Business builds take 3–5 weeks. Premium experiences with 3D and custom automation typically run 5–8 weeks. You get a live preview link from the first week, so you're never waiting in the dark.",
  },
  {
    q: "What does it cost?",
    a: "Every business is different, so we quote after a short discovery call — but our packages have fixed scopes and fixed prices, agreed before we start. No hourly billing, no surprise invoices. Message us on WhatsApp for an exact quote within a day.",
  },
  {
    q: "Do I need to provide content and images?",
    a: "No. We write conversion-focused copy and design custom visuals as part of every package. If you have brand assets or photography, we'll use them; if not, we create what's missing.",
  },
  {
    q: "How does WhatsApp automation actually work?",
    a: "We connect your business number to an AI assistant trained on your services, prices, and FAQs. It replies to enquiries in seconds, qualifies leads, books appointments, and hands over to a human whenever a conversation needs one.",
  },
  {
    q: "Will my website rank on Google?",
    a: "Every site ships with technical SEO built in: clean structure, schema markup, fast Core Web Vitals, and optimised metadata. Ranking for competitive keywords takes ongoing SEO work, which is available as a monthly engagement.",
  },
  {
    q: "Who owns the website and the code?",
    a: "You do — fully. Domain, hosting, code, and content are all in your name from day one. If you ever leave, everything goes with you.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every project includes a post-launch support window, and Business and Premium clients can add ongoing optimisation: monthly improvements, reporting, and new automations as your business grows.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr,1.4fr]">
        <SectionHeading
          eyebrow="FAQ"
          title={["Answers before", "you have to ask."]}
          description="Anything else? WhatsApp us — a human replies fast, and after hours our own automation does. Naturally."
        />
        <Accordion items={faqs} />
      </div>
    </section>
  );
}
