import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Button from "@/components/ui/Button";
import { servicePages } from "@/lib/services-content";
import { site, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website Development & AI Automation Company in Nagpur",
  description:
    "Safvex is a Nagpur-based website development and AI automation company helping local businesses get more customers, automate work, and grow smarter. Free business analysis.",
  alternates: { canonical: "/nagpur/" },
};

const localReasons = [
  "A Nagpur team you can actually meet — not a faceless portal",
  "Websites engineered to rank for Nagpur searches your customers make",
  "WhatsApp-first systems built for how Indian customers really enquire",
  "Local market understanding: clinics, real estate, education, retail & more",
  "Fixed-scope quotes in one WhatsApp message — no surprise invoices",
];

export default function NagpurPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Nagpur", item: `${site.url}/nagpur/` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main id="main">
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-40 md:px-8">
          <p className="font-mono text-eyebrow uppercase text-ink-faint">
            Nagpur, Maharashtra
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-display-lg font-bold text-ink">
            Website development &amp; AI automation company in Nagpur.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Safvex helps Nagpur businesses get more customers, automate
            repetitive work, and build a digital presence that earns trust.
            Premium websites, WhatsApp automation, SEO, and lead generation —
            built by a local team, delivered to global standards.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/free-business-analysis/" size="lg">
              Get a free business analysis{" "}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button
              href={wa("Hi Safvex! I'm a Nagpur business and I'd like to grow.")}
              external
              variant="secondary"
              size="lg"
            >
              WhatsApp us
            </Button>
          </div>
        </section>

        <section aria-label="Why local businesses choose Safvex" className="bg-cream/60 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="font-display text-display-md font-semibold text-ink">
              Why Nagpur businesses choose Safvex
            </h2>
            <ul className="mt-10 max-w-2xl space-y-4">
              {localReasons.map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden />
                  <span className="text-lg text-ink-muted">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <h2 className="font-display text-display-md font-semibold text-ink">
            Services for Nagpur businesses
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {servicePages.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}/`}
                  className="group flex h-full flex-col rounded-2.5xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-cobalt/40 hover:shadow-soft"
                >
                  <span className="font-display text-lg font-semibold text-ink">
                    {s.name}
                  </span>
                  <span className="mt-2 text-sm text-ink-muted">
                    {s.metaDescription.split(".")[0]}.
                  </span>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-cobalt">
                    Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
