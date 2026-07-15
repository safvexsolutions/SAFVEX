"use client";

import { faqs } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";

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
