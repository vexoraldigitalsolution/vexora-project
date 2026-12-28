import type { CaseStudy } from "@/types";

// Phase 4 & 6: Portfolio & case studies data (replaced/augmented by Laravel API in Phase 12)
export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-analytics-portal",
    title: "Real-Time Treasury & Analytics Portal",
    client: "Northstar Capital",
    category: "SaaS Platform",
    year: "2026",
    duration: "8 weeks",
    summary:
      "Rebuilt a legacy financial reporting dashboard into a sub-second Next.js web app with role-based access and live cashflow forecasting.",
    metric: "3.4x Faster Reporting",
    tags: ["Next.js", "TypeScript", "Tailwind", "Laravel API"],
    featured: true,
    challenge:
      "Northstar's analysts were waiting 8–12 seconds per report query on an outdated monolith, causing friction during daily treasury reviews and client calls.",
    solution:
      "We architected a streaming Next.js App Router frontend backed by indexed Laravel API endpoints, granular role permissions, and keyboard-first data tables.",
    results: [
      "Cut median report load time from 9.2s to under 800ms.",
      "Eliminated manual CSV exports with scheduled PDF and API feeds.",
      "Rolled out across 140+ internal analysts with zero downtime.",
    ],
    metrics: [
      { label: "Reporting Speed", value: "3.4x" },
      { label: "Median Load", value: "0.8s" },
      { label: "Active Analysts", value: "140+" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
  {
    slug: "headless-commerce-replatform",
    title: "Headless Commerce Replatforming",
    client: "Kanso Living",
    category: "E-Commerce",
    year: "2026",
    duration: "6 weeks",
    summary:
      "Migrated a high-traffic homeware brand to an edge-cached storefront on Cloudflare, cutting page load times and lifting mobile checkout.",
    metric: "+42% Mobile Conversion",
    tags: ["Next.js", "Cloudflare", "Stripe", "Design System"],
    featured: true,
    challenge:
      "Slow third-party theme scripts and unoptimized product imagery kept mobile Lighthouse scores below 45 and hurt paid ad ROAS.",
    solution:
      "Built a custom edge-cached storefront deployed on Cloudflare with instant faceted search, streamlined 2-step Stripe checkout, and a unified design system.",
    results: [
      "Increased mobile checkout conversion rate by 42% in 30 days.",
      "Achieved 98/100 Lighthouse Performance across product pages.",
      "Reduced cart abandonment with Apple Pay and Google Pay express checkout.",
    ],
    metrics: [
      { label: "Mobile Conversion", value: "+42%" },
      { label: "Lighthouse Score", value: "98/100" },
      { label: "TTFB (Edge)", value: "45ms" },
      { label: "Checkout Steps", value: "2" },
    ],
  },
  {
    slug: "healthcare-booking-suite",
    title: "Patient Scheduling & Telehealth Suite",
    client: "CareBridge Clinics",
    category: "Web & Mobile",
    year: "2025",
    duration: "10 weeks",
    summary:
      "Designed and shipped an accessible appointment booking portal and clinician admin panel serving 18 regional clinics.",
    metric: "99.98% Uptime",
    tags: ["React", "TypeScript", "Accessibility", "REST API"],
    featured: true,
    challenge:
      "Patients relied on phone calls to reschedule visits, overwhelming front-desk staff across 18 clinics.",
    solution:
      "Delivered a WCAG AA compliant patient booking flow with real-time slot locking, SMS reminders, and a unified clinician calendar.",
    results: [
      "Reduced inbound scheduling phone volume by 58%.",
      "Full keyboard and screen-reader accessibility across all booking steps.",
      "Deployed across 18 clinics with centralized admin reporting.",
    ],
    metrics: [
      { label: "Phone Volume", value: "-58%" },
      { label: "Clinics Live", value: "18" },
      { label: "Uptime", value: "99.98%" },
      { label: "WCAG Level", value: "AA" },
    ],
  },
  {
    slug: "ai-knowledge-copilot",
    title: "Internal Support & Docs Copilot",
    client: "Veridian Logistics",
    category: "AI & Automation",
    year: "2026",
    duration: "4 weeks",
    summary:
      "Built a grounded internal knowledge assistant that answers customs and SOP queries with direct policy citations.",
    metric: "-64% Ticket Escalations",
    tags: ["TypeScript", "Next.js", "LLM APIs", "Eval Suite"],
    featured: false,
    challenge:
      "Support agents spent 15+ minutes searching scattered PDFs and SOPs for regional customs rules during live customer chats.",
    solution:
      "Engineered a retrieval-augmented search and Q&A interface with strict source citations, confidence thresholds, and automated accuracy evals.",
    results: [
      "Cut internal ticket escalations by 64% within six weeks.",
      "Every answer links directly to the verified SOP paragraph.",
      "Tracked token usage and latency per team in real time.",
    ],
    metrics: [
      { label: "Escalations", value: "-64%" },
      { label: "Avg. Answer Time", value: "1.9s" },
      { label: "Citation Rate", value: "100%" },
      { label: "Rollout Time", value: "4 wks" },
    ],
  },
  {
    slug: "multi-brand-design-system",
    title: "Enterprise Multi-Brand Design System",
    client: "Aether Media Group",
    category: "Design System",
    year: "2025",
    duration: "5 weeks",
    summary:
      "Unified four digital publications under one token-driven Tailwind & Figma UI system with zero visual regressions.",
    metric: "3x Faster UI Delivery",
    tags: ["Figma", "Tailwind CSS", "Tokens", "React"],
    featured: false,
    challenge:
      "Four product squads maintained separate button, modal, and typography implementations, slowing down every feature release.",
    solution:
      "Created a shared CSS token architecture and 32 accessible React primitives synced between Figma and the monorepo.",
    results: [
      "Reduced new feature UI build time by 3x across four squads.",
      "Standardized dark/light contrast and focus states.",
      "Cut CSS bundle size by 48% across flagship properties.",
    ],
    metrics: [
      { label: "UI Velocity", value: "3x" },
      { label: "Primitives", value: "32" },
      { label: "CSS Reduction", value: "-48%" },
      { label: "Squads Adopted", value: "4" },
    ],
  },
];

export const portfolioCategories = [
  "All",
  ...Array.from(new Set(caseStudies.map((item) => item.category))),
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
