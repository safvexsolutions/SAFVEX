import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import LeadForm from "@/components/ui/LeadForm";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Business Analysis",
  description:
    "Book a free 30-minute business analysis. We'll show you exactly where your business is losing time and customers — and the system that fixes it.",
  alternates: { canonical: "/free-business-analysis" },
};

const covers = [
  "Where your business is losing leads today",
  "What competitors in your industry are doing better",
  "Which tasks AI could take off your plate this month",
  "A clear, no-obligation roadmap for the next 90 days",
];

export default function FreeBusinessAnalysisPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-7xl px-5 pb-28 pt-36 md:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr,1.1fr]">
          <div>
            <p className="font-mono text-eyebrow uppercase text-ink-faint">
              Free business analysis
            </p>
            <h1 className="mt-5 font-display text-display-md font-semibold text-ink">
              30 minutes that could change how your business runs.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">
              No pitch deck, no pressure. We look at your business the way a
              growth partner would — and tell you honestly what we&rsquo;d fix
              first, even if you never hire us.
            </p>
            <ul className="mt-10 space-y-4">
              {covers.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-cobalt"
                    aria-hidden
                  />
                  <span className="text-ink-muted">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <LeadForm
            formName="Free Business Analysis"
            submitLabel="Book my free analysis"
            successTitle="Booked — check your WhatsApp."
            successBody="We'll confirm your slot within a few hours. Prefer to talk right away? Message us on WhatsApp and we'll get started."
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
                name: "business",
                label: "Business type & city",
                placeholder: "e.g. Dental clinic, Pune",
              },
              {
                name: "message",
                label: "Your biggest growth challenge right now",
                placeholder:
                  "Not enough leads, slow replies, too much manual work…",
                type: "textarea",
              },
            ]}
          />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
