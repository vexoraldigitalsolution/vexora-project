import type { PricingTier, ServiceFaq } from "@/types";

// Phase 7: Pricing tiers data (replaced/augmented by Laravel API in Phase 12)
export const pricingTiers: PricingTier[] = [
  {
    id: "discovery-sprint",
    name: "Design & Audit Sprint",
    price: "$3,500",
    billingNote: "2-week fixed scope",
    description:
      "Ideal for teams needing a UX/UI overhaul, architecture blueprint, or Core Web Vitals audit before full build.",
    features: [
      "Technical & UX audit of existing product",
      "Brand & UI token system in Figma",
      "Interactive prototype for key flows",
      "Prioritized engineering roadmap & estimate",
    ],
    ctaLabel: "Book a Sprint",
    ctaHref: "/contact?service=brand-and-design-systems",
  },
  {
    id: "product-build",
    name: "Full Product Build",
    price: "$12,000+",
    billingNote: "4–10 week milestone delivery",
    description:
      "End-to-end design and full-stack Next.js / Laravel engineering from kickoff to Cloudflare production launch.",
    features: [
      "Dedicated product designer & senior engineers",
      "Next.js App Router + TypeScript codebase",
      "API integrations, auth & admin workflows",
      "Automated testing, SEO & Cloudflare deploy",
      "30 days post-launch warranty & support",
    ],
    highlighted: true,
    ctaLabel: "Start a Project",
    ctaHref: "/contact?service=web-and-saas-engineering",
  },
  {
    id: "dedicated-squad",
    name: "Dedicated Retainer",
    price: "$6,500",
    billingNote: "per month, cancel anytime",
    description:
      "Ongoing senior engineering and design capacity for post-launch iteration, new features, and performance tuning.",
    features: [
      "Weekly sprint planning & live demos",
      "Continuous feature delivery & bug fixes",
      "Core Web Vitals & uptime monitoring",
      "Direct Slack & GitHub PR collaboration",
    ],
    ctaLabel: "Discuss Retainer",
    ctaHref: "/contact",
  },
];

export const pricingFaqs: ServiceFaq[] = [
  {
    question: "How do milestone payments work?",
    answer:
      "Fixed-scope projects are split into clear milestones (typically 40% kickoff, 30% mid-build demo, and 30% upon production launch).",
  },
  {
    question: "Can we start with a smaller sprint before committing to a full build?",
    answer:
      "Yes. Many clients begin with a 2-week Design & Audit Sprint, and we credit 50% of that fee toward a Full Product Build.",
  },
  {
    question: "Do you work with existing internal engineering teams?",
    answer:
      "Absolutely. We regularly embed into existing GitHub repositories, follow your PR conventions, and hand off cleanly.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every full build includes 30 days of post-launch bug fixes, after which you can manage internally or switch to a Dedicated Retainer.",
  },
];
