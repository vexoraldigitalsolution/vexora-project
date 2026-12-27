import type { CaseStudy } from "@/types";

// Phase 4 & 6: Portfolio & case studies data (replaced/augmented by Laravel API in Phase 12)
export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-analytics-portal",
    title: "Real-Time Treasury & Analytics Portal",
    client: "Northstar Capital",
    category: "SaaS Platform",
    summary:
      "Rebuilt a legacy financial reporting dashboard into a sub-second Next.js web app with role-based access and live cashflow forecasting.",
    metric: "3.4x Faster Reporting",
    tags: ["Next.js", "TypeScript", "Tailwind", "Laravel API"],
    featured: true,
  },
  {
    slug: "headless-commerce-replatform",
    title: "Headless Commerce Replatforming",
    client: "Kanso Living",
    category: "E-Commerce",
    summary:
      "Migrated a high-traffic homeware brand to an edge-cached storefront on Cloudflare, cutting page load times and lifting mobile checkout.",
    metric: "+42% Mobile Conversion",
    tags: ["Next.js", "Cloudflare", "Stripe", "Design System"],
    featured: true,
  },
  {
    slug: "healthcare-booking-suite",
    title: "Patient Scheduling & Telehealth Suite",
    client: "CareBridge Clinics",
    category: "Web & Mobile",
    summary:
      "Designed and shipped an accessible appointment booking portal and clinician admin panel serving 18 regional clinics.",
    metric: "99.98% Uptime",
    tags: ["React", "TypeScript", "Accessibility", "REST API"],
    featured: true,
  },
];
