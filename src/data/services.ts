import type { Service } from "@/types";

// Phase 4 & 5: Core service catalog (replaced/augmented by Laravel API in Phase 12)
export const services: Service[] = [
  {
    slug: "web-and-saas-engineering",
    title: "Web & SaaS Engineering",
    summary:
      "Full-stack Next.js, React, and Laravel applications engineered for speed, security, and long-term scale.",
    icon: "code",
    features: [
      "Next.js App Router & TypeScript architecture",
      "REST & GraphQL API integrations",
      "Authentication, roles, and billing workflows",
    ],
    deliverables: [
      "Production codebase & CI/CD pipeline",
      "Automated test coverage",
      "Technical documentation",
    ],
  },
  {
    slug: "brand-and-design-systems",
    title: "Brand & Design Systems",
    summary:
      "Cohesive visual identities, Figma component libraries, and accessible UI token systems that scale across teams.",
    icon: "palette",
    features: [
      "Brand identity, typography & color tokens",
      "Reusable Figma & Tailwind component kits",
      "WCAG AA accessibility compliance",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    summary:
      "Cross-platform iOS and Android apps with native-grade performance, offline sync, and polished UX.",
    icon: "smartphone",
    features: [
      "React Native & Expo production builds",
      "Push notifications & biometric auth",
      "App Store & Play Store release management",
    ],
  },
  {
    slug: "ecommerce-platforms",
    title: "E-Commerce Platforms",
    summary:
      "High-converting headless storefronts, custom checkout flows, and inventory integrations built for revenue.",
    icon: "shopping-bag",
    features: [
      "Headless Shopify / Stripe / custom carts",
      "Sub-second product filtering & search",
      "Analytics & conversion tracking",
    ],
  },
  {
    slug: "cloud-and-performance",
    title: "Cloud & Edge Performance",
    summary:
      "Cloudflare edge deployments, Core Web Vitals optimization, and resilient infrastructure automation.",
    icon: "cloud",
    features: [
      "Cloudflare Pages, Workers & CDN caching",
      "95+ Lighthouse performance tuning",
      "Zero-downtime deployment pipelines",
    ],
  },
  {
    slug: "ai-workflow-automation",
    title: "AI & Workflow Automation",
    summary:
      "Practical AI copilots, document pipelines, and internal automations that eliminate repetitive manual work.",
    icon: "sparkles",
    features: [
      "LLM-powered search & knowledge assistants",
      "Automated lead routing & CRM sync",
      "Guardrails, evaluation & cost monitoring",
    ],
  },
];
