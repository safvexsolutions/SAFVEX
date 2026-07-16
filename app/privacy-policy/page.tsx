import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Safvex collects, uses, and protects your information.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-32 md:px-8">
      <p className="font-mono text-eyebrow uppercase text-ink-faint">Legal</p>
      <h1 className="mt-5 font-display text-display-md font-bold text-ink">
        Privacy policy
      </h1>
      <div className="mt-10 space-y-8 leading-relaxed text-ink-muted">
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            What we collect
          </h2>
          <p className="mt-3">
            When you contact us through this website, we collect the details
            you provide: your name, phone number, business type, and message.
            We also use standard analytics to understand how visitors use the
            site.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            How we use it
          </h2>
          <p className="mt-3">
            Your details are used solely to respond to your enquiry and, if
            you become a client, to deliver our services. We never sell your
            information, and we don’t add you to marketing lists without your
            consent.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Your choices
          </h2>
          <p className="mt-3">
            You can ask us to delete your information at any time by writing
            to {site.email}. We’ll confirm once it’s done.
          </p>
        </section>
        <p className="text-sm text-ink-faint">
          Last updated: July 2026 · Questions? Email {site.email}.
        </p>
      </div>
      <Link
        href="/"
        className="mt-12 inline-block font-medium text-cobalt hover:underline"
      >
        ← Back to home
      </Link>
    </main>
  );
}
