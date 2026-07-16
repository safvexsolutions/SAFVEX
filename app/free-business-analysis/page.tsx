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
  alternates: { canonical: "/free-business-analysis/" },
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
            successBody="We’ll confirm your slot within a few hours. Tap below to send us your details on WhatsApp and we’ll get started right away."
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
                name: "city",
                label: "City / country",
                placeholder: "e.g. Nagpur, India",
              },
              {
                name: "service",
                label: "What are you most interested in?",
                type: "select",
                placeholder: "Choose one…",
                options: [
                  "Website Development",
                  "AI Automation",
                  "WhatsApp Automation",
                  "SEO & Visibility",
                  "Ads & Lead Generation",
                  "Everything — full analysis",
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
