import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import { servicePages, getServicePage } from "@/lib/services-content";
import { site, wa } from "@/lib/site";
import { faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const page = getServicePage(params.slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/services/${page.slug}/` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${site.url}/services/${page.slug}/`,
    },
  };
}

export default function ServicePageRoute({
  params,
}: {
  params: { slug: string };
}) {
  const page = getServicePage(params.slug);
  if (!page) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.name,
    description: page.metaDescription,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      telephone: site.phone,
    },
    areaServed: ["Nagpur", "India", "Worldwide"],
    url: `${site.url}/services/${page.slug}/`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${site.url}/#services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.name,
        item: `${site.url}/services/${page.slug}/`,
      },
    ],
  };

  const related = servicePages.filter((s) => s.slug !== page.slug).slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(page.faqs)) }}
      />
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-40 md:px-8">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-ink-faint">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>{" "}
            / <span className="text-ink-muted">{page.name}</span>
          </nav>
          <h1 className="mt-6 max-w-4xl font-display text-display-lg font-bold text-ink">
            {page.h1}
          </h1>
          <div className="mt-8 max-w-2xl space-y-5">
            {page.intro.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink-muted">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/free-business-analysis/" size="lg">
              Get a free business analysis{" "}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button
              href={wa(`Hi Safvex! I'm interested in ${page.name}.`)}
              external
              variant="secondary"
              size="lg"
            >
              WhatsApp us
            </Button>
          </div>
        </section>

        {/* Outcomes */}
        <section aria-label="Outcomes" className="bg-cream/60 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="font-display text-display-md font-semibold text-ink">
              What this produces for your business
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.outcomes.map((o) => (
                <li
                  key={o.title}
                  className="rounded-2.5xl bg-white p-7 shadow-soft"
                >
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {o.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {o.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Includes */}
        <section
          aria-label="What's included"
          className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-[1fr,1.2fr]">
            <h2 className="font-display text-display-md font-semibold text-ink">
              What&rsquo;s included
            </h2>
            <ul className="space-y-4">
              {page.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-cobalt"
                    aria-hidden
                  />
                  <span className="text-lg text-ink-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <section aria-label="FAQs" className="bg-cream/60 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr,1.4fr]">
              <h2 className="font-display text-display-md font-semibold text-ink">
                {page.name} — common questions
              </h2>
              <Accordion items={page.faqs} />
            </div>
          </div>
        </section>

        {/* Related + CTA */}
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <h2 className="font-mono text-eyebrow uppercase text-ink-faint">
            Related services
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/services/${r.slug}/`}
                  className="inline-block rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-cobalt/40"
                >
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-16 rounded-4xl bg-ink p-10 text-paper md:p-14">
            <h2 className="max-w-2xl font-display text-display-md font-semibold">
              Ready to see what {page.name.toLowerCase()} could do for your
              business?
            </h2>
            <p className="mt-4 max-w-xl text-paper/60">
              Book a free business analysis — 30 minutes, no obligation, and
              you keep the roadmap either way.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/free-business-analysis/" variant="inverse" size="lg">
                Book my free analysis
              </Button>
              <Button
                href={wa(`Hi Safvex! I'm interested in ${page.name}.`)}
                external
                variant="whatsapp"
                size="lg"
              >
                WhatsApp us
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
