/**
 * Content for the dedicated service pages (/services/[slug]).
 * Each page gets unique copy, its own FAQs (with FAQ schema), outcomes,
 * and deliverables — the foundation for ranking beyond the homepage.
 */

export type ServicePage = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  outcomes: { title: string; note: string }[];
  includes: string[];
  faqs: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "website-development",
    name: "Website Development",
    metaTitle: "Website Development Services in Nagpur, India",
    metaDescription:
      "Premium, fast, conversion-focused websites for businesses in Nagpur and worldwide. Custom design, SEO built in, launched in weeks. Get a free business analysis.",
    h1: "Websites built to win customers, not just look good.",
    intro: [
      "Your website is usually the first employee a customer meets. If it loads slowly, looks generic, or buries the phone number, that customer quietly moves to a competitor. Safvex builds websites the other way around: every page is designed backwards from one question — what makes a visitor contact you?",
      "Based in Nagpur and working with businesses worldwide, we design and develop custom websites with premium branding, mobile-first performance, and search-engine foundations built in from day one. No templates, no page builders — engineering that stays fast as your business grows.",
    ],
    outcomes: [
      { title: "More enquiries", note: "Layouts and copy engineered around conversion, with WhatsApp and call CTAs where visitors expect them." },
      { title: "Instant credibility", note: "Custom design that makes a small business look like the market leader." },
      { title: "Found on Google", note: "Clean structure, fast Core Web Vitals, and schema markup baked into every page." },
      { title: "Zero maintenance stress", note: "Hosting, security, and updates handled under our Growth plans." },
    ],
    includes: [
      "Custom design — no templates, shaped around your brand",
      "Mobile-first, fast-loading build (90+ Lighthouse targets)",
      "Conversion-focused copywriting",
      "On-page SEO: metadata, schema, sitemap, clean URLs",
      "WhatsApp, call, and contact-form integration",
      "Analytics and conversion tracking",
      "Launch on your own domain with SSL",
      "Training so your team can request updates easily",
    ],
    faqs: [
      { q: "How much does a website cost in India?", a: "It depends on scope: a focused 5-page business website costs far less than an e-commerce build or an immersive premium site. Safvex quotes a fixed price after a short discovery call, so there are no hourly surprises. Message us on WhatsApp and you'll have an exact quote within a day." },
      { q: "How long does it take to build?", a: "A Basic build ships in 2–3 weeks, Business builds in 3–5 weeks, and Premium experiences in 5–8 weeks. You get a live preview link from the first week." },
      { q: "Do you redesign existing websites?", a: "Yes. We audit what's working, keep the equity you've built (domain, rankings, content), and rebuild the design and performance around conversion." },
    ],
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    metaTitle: "AI Automation Services for Businesses — Nagpur, India",
    metaDescription:
      "Automate repetitive work with AI: receptionists, customer support, bookings, follow-ups, and workflows. Save 100+ hours a month. Safvex — Nagpur, serving worldwide.",
    h1: "AI that does the repetitive work, so your team does the valuable work.",
    intro: [
      "Every business has the same hidden payroll: hours spent answering the same questions, chasing the same follow-ups, and copying data between tools. AI automation removes that payroll. Safvex builds AI systems that answer customers in seconds, book appointments, qualify leads, and keep your operations moving — 24 hours a day.",
      "We start with a simple audit: which tasks eat your team's week, and which of them should never require a human again. Then we build exactly that — no buzzwords, just measured hours saved.",
    ],
    outcomes: [
      { title: "8-second replies", note: "AI receptionists answer every enquiry instantly — including the 41% that arrive after hours." },
      { title: "100+ hours saved monthly", note: "Follow-ups, reminders, reports, and data entry handled automatically." },
      { title: "No missed leads", note: "Every enquiry captured, qualified, and routed to the right person." },
      { title: "Happier customers", note: "Instant, accurate answers trained on your actual business." },
    ],
    includes: [
      "AI receptionist and customer support assistants",
      "Appointment and booking automation",
      "Lead qualification and routing",
      "Workflow automation between your existing tools",
      "CRM integration and data sync",
      "Email and WhatsApp follow-up sequences",
      "Monthly monitoring and optimisation",
    ],
    faqs: [
      { q: "Will AI automation work for a small business?", a: "Small businesses often see the biggest impact, because one automation can free up a meaningful share of a small team's week. We size every system to your actual volume — you never pay for enterprise complexity you don't need." },
      { q: "What can be automated first?", a: "The fastest wins are usually enquiry replies, appointment booking, and follow-ups — they're high-volume, repetitive, and directly tied to revenue. Our free business analysis identifies your specific quick wins." },
      { q: "Does AI replace my staff?", a: "No — it removes the repetitive part of their day so they can focus on customers, sales, and the work that actually needs judgement." },
    ],
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp Automation",
    metaTitle: "WhatsApp Automation for Business — Instant Replies & Bookings",
    metaDescription:
      "Automate your business WhatsApp: instant replies, lead collection, appointment booking, and follow-ups. Never miss an enquiry again. Safvex, Nagpur.",
    h1: "Your WhatsApp, answering in seconds — day and night.",
    intro: [
      "In India, business happens on WhatsApp. But most businesses reply in hours, and enquiries that wait go elsewhere. WhatsApp automation connects your business number to an AI assistant trained on your services, prices, and FAQs — so every message gets an instant, accurate reply, and every lead gets captured.",
      "Safvex sets up the full system: smart replies, lead collection, appointment booking, order updates, and human handover the moment a conversation needs one.",
    ],
    outcomes: [
      { title: "Zero missed enquiries", note: "Every message answered in seconds, including nights and weekends." },
      { title: "More bookings", note: "Customers book appointments inside the chat — no app, no forms." },
      { title: "Automatic follow-ups", note: "Quotes, reminders, and review requests sent at the right moment." },
      { title: "One organised inbox", note: "Leads tagged, qualified, and routed to your team." },
    ],
    includes: [
      "AI assistant trained on your business",
      "Instant replies to common questions",
      "Lead collection with automatic qualification",
      "Appointment and booking flows",
      "Follow-up and reminder sequences",
      "Broadcasts and customer updates",
      "Human handover rules and team inbox",
    ],
    faqs: [
      { q: "Does this use my existing WhatsApp number?", a: "Yes — we connect your existing business number through the official WhatsApp Business platform, so customers see the same number they already know." },
      { q: "Will customers know they're talking to AI?", a: "The assistant is transparent and helpful, answers in your brand's tone, and hands over to a human instantly whenever a conversation needs one. Customers care about fast, accurate answers — that's what they get." },
      { q: "Is it compliant with WhatsApp's rules?", a: "Yes. We build on the official WhatsApp Business API with approved templates and opt-in flows, which protects your number from being blocked." },
    ],
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    metaTitle: "SEO Services in Nagpur — Rank for Searches That Buy",
    metaDescription:
      "Technical SEO, local SEO, and content strategy that attracts qualified traffic — not just rankings. SEO services by Safvex, Nagpur, serving clients worldwide.",
    h1: "SEO that attracts buyers, not just visitors.",
    intro: [
      "Ranking #1 for a keyword nobody searches — or one that never converts — is a vanity metric. Real SEO starts with the searches your buyers actually make, then builds the technical foundation, content, and authority to win them.",
      "Safvex approaches SEO as engineering plus strategy: fast Core Web Vitals, clean structure, schema markup, genuinely useful content, and local visibility for businesses that serve a city. Every month you see what moved and why.",
    ],
    outcomes: [
      { title: "Qualified traffic", note: "Visibility for high-intent searches — the ones that end in a phone call." },
      { title: "Local dominance", note: "Map-pack presence and city-level rankings for businesses that serve Nagpur or any local market." },
      { title: "Compounding results", note: "Unlike ads, rankings keep working after the work is done." },
      { title: "Transparent reporting", note: "Monthly reports in plain language: rankings, traffic, enquiries." },
    ],
    includes: [
      "Full technical SEO audit and fixes",
      "Keyword research mapped to buyer intent",
      "On-page optimisation: metadata, structure, internal linking",
      "Schema markup (business, services, FAQs)",
      "Local SEO and Google Business Profile optimisation",
      "Content strategy and creation",
      "Monthly reporting and continuous optimisation",
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Local and low-competition keywords often move in 6–12 weeks; competitive national keywords take 4–6 months or more. We prioritise quick local wins while the longer plays compound in the background." },
      { q: "SEO vs Google Ads — which should I choose?", a: "Ads buy immediate visibility; SEO builds an asset that keeps producing after you stop paying. Most growing businesses run both: ads for this month's leads, SEO for every month after." },
      { q: "Do you guarantee #1 rankings?", a: "No honest agency can — Google's results change constantly and nobody controls them. What we guarantee is the process: technical excellence, genuinely useful content, and transparent monthly measurement of the outcomes that matter — traffic and enquiries." },
    ],
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    metaTitle: "Google Ads Management — High-Intent Leads, Tracked to Revenue",
    metaDescription:
      "Google Ads campaigns built around buyer intent, with every rupee tracked to a lead. Search, local, and remarketing campaigns by Safvex, Nagpur.",
    h1: "Google Ads with every rupee accountable.",
    intro: [
      "Google Ads puts you in front of people at the exact moment they search for what you sell — which makes it the highest-intent advertising that exists, and also the easiest place to burn money on the wrong clicks.",
      "Safvex builds campaigns around buyer intent: tightly themed keywords, negative-keyword discipline, landing pages built to convert, and tracking that connects every rupee of spend to an actual enquiry. If a campaign doesn't pay for itself, we fix it or kill it — even if it's ours.",
    ],
    outcomes: [
      { title: "Leads this week", note: "Ads start producing enquiries as soon as campaigns go live." },
      { title: "Lower cost per lead", note: "Intent-first structure and constant pruning cut wasted spend." },
      { title: "Full visibility", note: "Dashboards that show spend, clicks, and — most importantly — enquiries." },
      { title: "Landing pages that convert", note: "Traffic lands on pages built for one job, not your homepage." },
    ],
    includes: [
      "Campaign strategy and account structure",
      "Keyword and competitor research",
      "Ad copywriting and extensions",
      "Conversion-focused landing pages",
      "Call, form, and WhatsApp conversion tracking",
      "Weekly optimisation and negative-keyword pruning",
      "Plain-language monthly reporting",
    ],
    faqs: [
      { q: "What budget do I need for Google Ads?", a: "Enough to gather meaningful data for your market — for most local service businesses that's a modest daily budget; competitive industries need more. We recommend a starting budget after checking real search volumes and click costs for your keywords." },
      { q: "How fast will I see leads?", a: "Usually within the first week of launch. The first month is about gathering data and cutting waste; months two and three are where cost per lead typically drops significantly." },
      { q: "Do you handle the landing pages too?", a: "Yes — sending paid traffic to a weak page wastes most of the budget. We build dedicated landing pages matched to each campaign's promise." },
    ],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    metaTitle: "Meta Ads (Facebook & Instagram) Management for Businesses",
    metaDescription:
      "Instagram and Facebook ad campaigns with creative that stops thumbs and targeting that finds buyers. Meta Ads management by Safvex, Nagpur.",
    h1: "Instagram & Facebook ads that stop thumbs and start conversations.",
    intro: [
      "Meta Ads reach people before they search — while they scroll. That makes creative everything: the right image or video stops the thumb, the right message earns the click, and the right follow-up turns interest into an enquiry.",
      "Safvex runs Meta campaigns end to end: strategy, scroll-stopping creative, precise audiences, and lead flows connected straight to your WhatsApp — so interest becomes a conversation within seconds.",
    ],
    outcomes: [
      { title: "Demand creation", note: "Reach ideal customers who didn't know you existed this morning." },
      { title: "Leads into WhatsApp", note: "Click-to-WhatsApp campaigns turn ad interest into live conversations." },
      { title: "Creative that converts", note: "Hooks, visuals, and offers tested weekly — winners scaled, losers cut." },
      { title: "Retargeting that closes", note: "Stay in front of visitors until they're ready to buy." },
    ],
    includes: [
      "Campaign strategy and funnel design",
      "Ad creative: images, video edits, and copy",
      "Audience research and precise targeting",
      "Click-to-WhatsApp and lead-form campaigns",
      "Retargeting audiences and sequences",
      "Pixel and conversion-API tracking",
      "Weekly creative testing and monthly reporting",
    ],
    faqs: [
      { q: "Which works better — Meta Ads or Google Ads?", a: "They do different jobs. Google captures existing demand (people already searching); Meta creates demand (people discovering you). Local services with urgent intent lean Google; visual brands, offers, and awareness lean Meta. Many businesses need both." },
      { q: "Do I need professional photos and videos?", a: "Helpful, but not required to start. We can build effective creative from your existing photos, simple phone footage, and well-designed graphics — then reinvest in richer creative as results come in." },
      { q: "How do you measure success?", a: "Enquiries and cost per enquiry — not likes or reach. Every campaign is tracked to actual conversations and leads." },
    ],
  },
  {
    slug: "google-business-profile",
    name: "Google Business Profile",
    metaTitle: "Google Business Profile Management — Own the Local Map Pack",
    metaDescription:
      "Google Business Profile setup and management: rankings in the local map pack, more calls, reviews, and direction requests. Safvex, Nagpur.",
    h1: "Own the map pack in your city.",
    intro: [
      "When someone searches for a service 'near me', Google shows three local businesses before anything else. Being in that map pack — with strong reviews and complete information — is often worth more than any advertising a local business can buy.",
      "Safvex manages your Google Business Profile like the asset it is: complete and accurate information, weekly activity, review growth and responses, and monthly reporting on calls, direction requests, and website visits.",
    ],
    outcomes: [
      { title: "Map-pack visibility", note: "Rank in the local three-pack for the services you actually sell." },
      { title: "More calls", note: "Optimised profiles turn searches directly into phone calls." },
      { title: "Review momentum", note: "Systematic review requests build the social proof that wins clicks." },
      { title: "Accurate everywhere", note: "Consistent business details across Google, maps, and directories." },
    ],
    includes: [
      "Profile setup or full audit and cleanup",
      "Category, service, and attribute optimisation",
      "Photo strategy and regular posts",
      "Review generation system and professional responses",
      "Q&A management",
      "Spam and competitor-edit monitoring",
      "Monthly performance reporting",
    ],
    faqs: [
      { q: "I already have a profile — why isn't it ranking?", a: "The usual causes: incomplete information, wrong or missing categories, thin reviews, inactivity, or inconsistent business details across the web. Our audit identifies exactly which factors are holding yours back." },
      { q: "How do I get more Google reviews?", a: "Systematically: ask every happy customer at the right moment, make it one tap (we set up direct review links and QR codes), and respond to every review. Steady genuine reviews beat occasional bursts." },
      { q: "Does this replace SEO?", a: "It's one part of local SEO. The profile wins the map pack; your website wins the organic results below it. Together they can give a local business two placements on page one." },
    ],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    metaTitle: "Lead Generation Systems — Predictable, Qualified Enquiries",
    metaDescription:
      "Full-funnel lead generation: traffic, conversion, instant follow-up, and tracking — one system that fills your pipeline predictably. Safvex, Nagpur.",
    h1: "A pipeline that fills itself, predictably.",
    intro: [
      "Most businesses don't have a leads problem — they have a system problem. Traffic arrives but doesn't convert; enquiries come in but wait hours for a reply; follow-ups depend on whoever remembers. Fixing any one piece helps a little. Connecting all of them changes the business.",
      "Safvex builds the full system: the right traffic sources for your market, pages built to convert, AI follow-up that responds in seconds, and tracking that shows exactly what each lead cost and where it came from.",
    ],
    outcomes: [
      { title: "Predictable enquiries", note: "A measured system, not a lucky month — you know what produces leads." },
      { title: "Seconds-fast follow-up", note: "AI responds instantly; speed-to-lead is the biggest conversion lever there is." },
      { title: "Qualified, not just plentiful", note: "Leads scored and filtered so your team talks to buyers." },
      { title: "Known cost per lead", note: "Every source tracked, so budget flows to what works." },
    ],
    includes: [
      "Funnel strategy for your specific market",
      "Traffic: SEO, Google Ads, and/or Meta Ads as fits",
      "High-converting landing pages",
      "Instant AI follow-up on WhatsApp and email",
      "Lead qualification and routing",
      "CRM setup and pipeline tracking",
      "Monthly optimisation and reporting",
    ],
    faqs: [
      { q: "How is this different from just running ads?", a: "Ads are one input. A lead generation system also owns what happens after the click — the landing page, the instant follow-up, the qualification, the tracking. That's where most leads are actually won or lost." },
      { q: "What industries does this work for?", a: "Any business where an enquiry leads to a conversation: clinics, real estate, education, professional services, contractors, B2B. The channels change per industry; the system logic stays the same." },
      { q: "When will I see results?", a: "Paid channels typically produce leads within the first two weeks; the system's cost per lead usually improves substantially over the first 90 days as data accumulates and we cut what underperforms." },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
