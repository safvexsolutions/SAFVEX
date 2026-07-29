import Link from "next/link";
import { site, wa, waMessages } from "@/lib/site";

const nav = [
  { href: "/about/", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#results", label: "Results" },
  { href: "/#work", label: "Work" },
  { href: "/#packages", label: "Packages" },
  { href: "/#contact", label: "Contact" },
  { href: "/nagpur/", label: "Nagpur" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-[2fr,1fr,1fr]">
          <div>
            <p className="font-display text-3xl font-bold">
              Safvex<span className="text-gradient">.</span>
            </p>
            <p className="mt-4 max-w-sm leading-relaxed text-paper/60">
              {site.tagline}. AI automation, premium websites, and lead
              generation for ambitious businesses.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="font-mono text-eyebrow uppercase text-paper/40">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-paper/70 transition-colors duration-200 hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-mono text-eyebrow uppercase text-paper/40">
              Contact
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="text-paper/70 transition-colors duration-200 hover:text-paper"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper/70 transition-colors duration-200 hover:text-paper"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={wa(waMessages.float)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/70 transition-colors duration-200 hover:text-paper"
                >
                  WhatsApp us
                </a>
              </li>
              <li className="text-paper/50">{site.location}</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line-dark pt-8 text-sm text-paper/40 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/free-business-analysis/"
              className="transition-colors duration-200 hover:text-paper"
            >
              Free business analysis
            </Link>
            <Link
              href="/privacy-policy/"
              className="transition-colors duration-200 hover:text-paper"
            >
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
