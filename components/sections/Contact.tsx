"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, Phone, CalendarDays } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import LeadForm from "@/components/ui/LeadForm";
import { site, wa, waMessages } from "@/lib/site";
import { fadeUp, viewportOnce } from "@/lib/animations";

const channels = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    note: "Fastest reply — usually within minutes",
    href: wa(waMessages.contact),
    external: true,
    tint: "bg-[#25D366]/15 text-[#128C7E]",
    ring: "hover:border-[#25D366]/50",
  },
  {
    icon: Phone,
    title: "Call us",
    note: site.phoneDisplay,
    href: `tel:${site.phone}`,
    external: false,
    tint: "bg-brand-gradient-soft text-cobalt",
    ring: "hover:border-cobalt/40",
  },
  {
    icon: Mail,
    title: "Email",
    note: site.email,
    href: `mailto:${site.email}`,
    external: false,
    tint: "bg-brand-gradient-soft text-cobalt",
    ring: "hover:border-cobalt/40",
  },
  {
    icon: CalendarDays,
    title: "Free business analysis",
    note: "30 minutes · zero obligation",
    href: "/free-business-analysis",
    external: false,
    tint: "bg-brand-gradient-soft text-iris",
    ring: "hover:border-iris/40",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-cream/60 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr,1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title={["Tell us where", "you want to grow."]}
              description="Share a few details and we’ll come back within one business day with next steps — or skip the form entirely and message us."
            />
            <ul className="mt-10 space-y-4">
              {channels.map((c, i) => (
                <motion.li
                  key={c.title}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className={`group flex items-center gap-4 rounded-2.5xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:shadow-soft ${c.ring}`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.tint}`}
                    >
                      <c.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">
                        {c.title}
                      </span>
                      <span className="text-sm text-ink-muted">{c.note}</span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <LeadForm
              formName="Start Your Project"
              submitLabel="Send message"
              successTitle="Message received — we’re on it."
              successBody="Expect a reply within one business day. Tap below to send us the same details on WhatsApp for a faster response."
              fields={[
                {
                  name: "name",
                  label: "Your name",
                  placeholder: "Priya Sharma",
                  autoComplete: "name",
                },
                {
                  name: "phone",
                  label: "Phone / WhatsApp",
                  placeholder: "+91 98XXX XXXXX",
                  type: "tel",
                  autoComplete: "tel",
                },
                {
                  name: "email",
                  label: "Email",
                  placeholder: "you@business.com",
                  type: "email",
                  autoComplete: "email",
                },
                {
                  name: "company",
                  label: "Company / business name",
                  placeholder: "e.g. Novacare Clinic",
                  autoComplete: "organization",
                },
                {
                  name: "service",
                  label: "Service required",
                  type: "select",
                  placeholder: "Choose a service…",
                  options: [
                    "Website Development",
                    "AI Automation",
                    "WhatsApp Automation",
                    "SEO",
                    "Google Ads",
                    "Meta Ads",
                    "Google Business Profile",
                    "Lead Generation",
                    "AI Chatbots",
                    "Business Automation",
                    "Custom Software",
                    "Not sure yet — advise me",
                  ],
                },
                {
                  name: "package",
                  label: "Package details",
                  type: "select",
                  placeholder: "Choose a package…",
                  required: false,
                  options: [
                    "🌱 Starter Growth — monthly · website care, security, AI chatbot & WhatsApp",
                    "📈 Business Growth — monthly · SEO, Google Business Profile, bookings & reports",
                    "👑 Premium Growth — monthly · design refresh, advanced SEO & conversion optimisation",
                    "Basic Build — one-time · custom 5-page website",
                    "Business Build — one-time · premium branding & lead capture",
                    "Premium Build — one-time · 3D, AI chatbot & automation suite",
                    "Not sure yet — recommend for me",
                  ],
                },
                {
                  name: "city",
                  label: "City / country",
                  placeholder: "e.g. Nagpur, India",
                  wide: true,
                },
                {
                  name: "message",
                  label: "Your business details & what you want to achieve",
                  placeholder:
                    "Tell us about your business — more customers, a premium website, automated follow-ups…",
                  type: "textarea",
                },
              ]}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
