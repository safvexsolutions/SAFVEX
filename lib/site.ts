/**
 * Single source of truth for business details.
 * Update once — every CTA, schema block, and meta tag reads from here.
 */
export const site = {
  name: "Safvex",
  legalName: "Safvex",
  tagline: "Helping Businesses Grow Smarter",
  description:
    "Safvex helps businesses attract more customers, automate repetitive work, and build a stronger digital presence through intelligent AI automation, high-performance websites, and growth-focused digital solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://safvex.com",
  email: "safvexsolutions@gmail.com",
  phone: "+917776900037",
  phoneDisplay: "+91 77769 00037",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "917776900037",
  location: "Pune, India — serving clients worldwide",
  founded: "2023",
  social: {
    instagram: "https://instagram.com/safvex",
    linkedin: "https://linkedin.com/company/safvex",
    twitter: "https://x.com/safvex",
  },
  calendly: "https://calendly.com/safvex/consultation",
  founder: {
    // TODO: replace with the founder’s real name before launch
    name: "Founder, Safvex",
    role: "Founder & Growth Strategist",
    bio: "An engineer by training and currently pursuing an MBA, he built Safvex on a simple conviction: technology should produce business results, not complexity. He combines an engineer’s discipline for systems with a business student’s obsession with ROI — which is why every Safvex project starts with your numbers, not your homepage.",
    education: ["Engineering graduate", "MBA (pursuing)"],
    photo: "/founder.jpg",
  },
};

/**
 * EmailJS — powers both the contact form and the Free Business Analysis form.
 * The public key is designed to be exposed client-side.
 */
export const emailjs = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_zkqa3cq",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_glm4qh8",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "jjpjglujpSG0LDXex",
};

/** WhatsApp deep link with per-section prefilled message for attribution. */
export function wa(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Package enquiry — the exact questionnaire Safvex wants filled in. */
export function waPackage(pkgName: string) {
  return wa(
    [
      `Hi Safvex! I’m interested in the ${pkgName} package.`,
      "",
      "Name:",
      "Phone:",
      "Email:",
      "City/Country:",
      `Package details: ${pkgName}`,
      "Your current business details:",
    ].join("\n")
  );
}

/** Form handoff — sends every filled field to WhatsApp after submit. */
export function waFromForm(formName: string, entries: [string, string][]) {
  const lines = [
    `New enquiry — ${formName} (Safvex website)`,
    "",
    ...entries.map(([label, value]) => `${label}: ${value}`),
  ];
  return wa(lines.join("\n"));
}

export const waMessages = {
  hero: "Hi Safvex! I'd like a free business analysis.",
  services: "Hi Safvex! I want to know more about your services.",
  packages: (pkg: string) => `Hi Safvex! I'm interested in the ${pkg} package.`,
  finalCta: "Hi Safvex! I'm ready to grow — let's talk.",
  contact: "Hi Safvex! I have a project in mind.",
  float: "Hi Safvex! I found you through your website.",
};
