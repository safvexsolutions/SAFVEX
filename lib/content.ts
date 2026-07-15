import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Code2,
  Compass,
  Globe,
  Magnet,
  MapPin,
  Megaphone,
  MessageSquare,
  MessagesSquare,
  MousePointerClick,
  Search,
  Workflow,
} from "lucide-react";

/**
 * Page content shared between server components (SEO schema on the page)
 * and client components (the rendered sections). Keep this file free of
 * "use client" so the server can read it at build time.
 */

type Service = {
  icon: LucideIcon;
  title: string;
  blurb: string;
  soon?: boolean;
};

export const services: Service[] = [
  {
    icon: Bot,
    title: "AI Automation",
    blurb: "Repetitive work handled by AI — follow-ups, bookings, reports.",
  },
  {
    icon: Globe,
    title: "Website Development",
    blurb: "Premium, fast websites engineered to convert visitors into leads.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Automation",
    blurb: "Instant replies, smart routing, and broadcasts your customers read.",
  },
  {
    icon: Search,
    title: "SEO",
    blurb: "Rank for the searches your buyers actually make.",
  },
  {
    icon: MousePointerClick,
    title: "Google Ads",
    blurb: "High-intent traffic with every rupee tracked to a lead.",
  },
  {
    icon: Megaphone,
    title: "Meta Ads",
    blurb: "Instagram and Facebook campaigns built around creative that stops thumbs.",
  },
  {
    icon: MapPin,
    title: "Google Business Profile",
    blurb: "Own the map pack — reviews, posts, and calls from local search.",
  },
  {
    icon: Magnet,
    title: "Lead Generation",
    blurb: "Full-funnel systems that fill your pipeline predictably.",
  },
  {
    icon: Compass,
    title: "Automation Consulting",
    blurb: "A roadmap for what to automate first — and what not to.",
  },
  {
    icon: MessagesSquare,
    title: "AI Chatbots",
    blurb: "Trained on your business. Answers like your best salesperson.",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    blurb: "CRM, invoicing, and ops connected into one quiet machine.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    blurb: "Tools built for your exact workflow when off-the-shelf won't do.",
  },
];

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
