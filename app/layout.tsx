import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { organizationSchema, localBusinessSchema } from "@/lib/schema";
import SmoothScroll from "@/components/providers/SmoothScroll";
import PageTransition from "@/components/providers/PageTransition";
import Preloader from "@/components/providers/Preloader";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — AI Automation & Premium Website Agency`,
    template: `%s — ${site.name}`,
  },
  description:
    "Safvex builds AI automation, award-level websites, and lead generation systems that grow your business while you sleep. Premium digital growth agency.",
  keywords: [
    "AI automation agency",
    "website development agency",
    "WhatsApp automation",
    "lead generation",
    "SEO agency",
    "Google Ads",
    "Meta Ads",
    "premium web design",
    "business automation",
    "Safvex",
    "website development Nagpur",
    "AI automation Nagpur",
    "SEO company Nagpur",
    "digital marketing agency Nagpur",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Growth Systems That Run Themselves`,
    description:
      "AI automation, premium websites, and lead generation for ambitious businesses.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Safvex — AI Automation & Premium Website Agency",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Growth Systems That Run Themselves`,
    description:
      "AI automation, premium websites, and lead generation for ambitious businesses.",
    images: ["/og.png"],
    creator: "@safvex",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema()),
          }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll>
          <PageTransition>{children}</PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
