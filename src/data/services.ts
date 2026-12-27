import type { Service } from "@/types";

// Phase 5: Complete service catalog (replaced/augmented by Laravel API in Phase 12)
export const services: Service[] = [
  {
    slug: "web-and-saas-engineering",
    title: "Web & SaaS Engineering",
    tagline: "Full-stack web applications built for speed, clarity, and scale.",
    summary:
      "Full-stack Next.js, React, and Laravel applications engineered for speed, security, and long-term scale.",
    icon: "code",
    timeline: "4–10 weeks",
    features: [
      "Next.js App Router & TypeScript architecture",
      "REST & GraphQL API integrations",
      "Authentication, roles, and billing workflows",
      "Clean, maintainable component & data layers",
    ],
    deliverables: [
      "Production codebase & CI/CD pipeline",
      "Automated typecheck, lint & test suite",
      "Architecture & handover documentation",
    ],
    idealFor: [
      "B2B SaaS products",
      "Customer & partner portals",
      "Internal operations dashboards",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Laravel", "PostgreSQL"],
    faqs: [
      {
        question: "Can you integrate with our existing Laravel or REST backend?",
        answer:
          "Yes. We structure our data layer with clean API adapters so your Next.js frontend connects seamlessly to Laravel or any existing REST/GraphQL service.",
      },
      {
        question: "Do we own the full source code?",
        answer:
          "100%. All repositories, documentation, and deployment configs are delivered directly to your organization.",
      },
    ],
  },
  {
    slug: "brand-and-design-systems",
    title: "Brand & Design Systems",
    tagline: "Consistent visual identities and token-driven UI libraries.",
    summary:
      "Cohesive visual identities, Figma component libraries, and accessible UI token systems that scale across teams.",
    icon: "palette",
    timeline: "2–5 weeks",
    features: [
      "Brand identity, typography & color tokens",
      "Reusable Figma & Tailwind component kits",
      "WCAG AA accessibility compliance",
      "Interactive states & responsive rules",
    ],
    deliverables: [
      "Design tokens & Tailwind theme config",
      "Production UI component library",
      "Brand & usage guidelines",
    ],
    idealFor: [
      "Growing product teams",
      "Rebrands & product launches",
      "Multi-product organizations",
    ],
    techStack: ["Figma", "Tailwind CSS", "CSS Tokens", "Radix / Aria"],
    faqs: [
      {
        question: "Do you deliver code alongside Figma?",
        answer:
          "Yes. Every design system ships with both Figma components and ready-to-use React/Tailwind primitives.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    tagline: "Cross-platform iOS & Android experiences with native polish.",
    summary:
      "Cross-platform iOS and Android apps with native-grade performance, offline sync, and polished UX.",
    icon: "smartphone",
    timeline: "6–12 weeks",
    features: [
      "React Native & Expo production builds",
      "Push notifications & biometric auth",
      "Offline-first caching & background sync",
      "App Store & Play Store release management",
    ],
    deliverables: [
      "iOS & Android release builds",
      "Shared API & state management layer",
      "Store submission & crash monitoring setup",
    ],
    idealFor: [
      "Consumer & marketplace apps",
      "Field-team companion apps",
      "Telehealth & booking platforms",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "REST API"],
    faqs: [
      {
        question: "Can the mobile app share code or APIs with our web app?",
        answer:
          "Yes. We share TypeScript types, validation schemas, and backend APIs between web and mobile to reduce maintenance.",
      },
    ],
  },
  {
    slug: "ecommerce-platforms",
    title: "E-Commerce Platforms",
    tagline: "High-converting headless storefronts built for speed and revenue.",
    summary:
      "High-converting headless storefronts, custom checkout flows, and inventory integrations built for revenue.",
    icon: "shopping-bag",
    timeline: "4–8 weeks",
    features: [
      "Headless Shopify / Stripe / custom carts",
      "Sub-second product filtering & search",
      "Custom checkout & subscription flows",
      "Analytics & conversion event tracking",
    ],
    deliverables: [
      "Edge-cached storefront",
      "Payment & ERP/inventory webhooks",
      "SEO & structured product schema",
    ],
    idealFor: [
      "D2C brands scaling traffic",
      "B2B wholesale portals",
      "Subscription commerce",
    ],
    techStack: ["Next.js", "Stripe", "Shopify API", "Cloudflare"],
    faqs: [
      {
        question: "Why headless commerce instead of a standard theme?",
        answer:
          "Headless storefronts deliver sub-second page transitions, full checkout flexibility, and significantly higher mobile conversion rates.",
      },
    ],
  },
  {
    slug: "cloud-and-performance",
    title: "Cloud & Edge Performance",
    tagline: "Cloudflare edge deployments and Core Web Vitals engineering.",
    summary:
      "Cloudflare edge deployments, Core Web Vitals optimization, and resilient infrastructure automation.",
    icon: "cloud",
    timeline: "1–3 weeks",
    features: [
      "Cloudflare Pages, Workers & CDN caching",
      "95+ Lighthouse performance tuning",
      "Zero-downtime CI/CD pipelines",
      "Security headers & Turnstile protection",
    ],
    deliverables: [
      "Cloudflare Worker / Pages setup",
      "Before/after Core Web Vitals audit",
      "Automated GitHub deployment pipeline",
    ],
    idealFor: [
      "Slow legacy web apps",
      "High-traffic marketing sites",
      "Global SaaS teams",
    ],
    techStack: ["Cloudflare Workers", "OpenNext", "Wrangler", "GitHub Actions"],
    faqs: [
      {
        question: "Will migrating to Cloudflare require downtime?",
        answer:
          "No. We validate preview deployments on workers.dev first and switch DNS cleanly with zero downtime.",
      },
    ],
  },
  {
    slug: "ai-workflow-automation",
    title: "AI & Workflow Automation",
    tagline: "Practical AI copilots and internal automations with guardrails.",
    summary:
      "Practical AI copilots, document pipelines, and internal automations that eliminate repetitive manual work.",
    icon: "sparkles",
    timeline: "2–6 weeks",
    features: [
      "LLM-powered search & knowledge assistants",
      "Automated lead routing & CRM sync",
      "Document extraction & classification",
      "Guardrails, evaluation & cost monitoring",
    ],
    deliverables: [
      "Production AI workflow endpoints",
      "Prompt & evaluation test suite",
      "Usage & cost observability dashboard",
    ],
    idealFor: [
      "Support & operations teams",
      "Document-heavy workflows",
      "Custom internal copilots",
    ],
    techStack: ["TypeScript", "Next.js", "Laravel", "LLM APIs"],
    faqs: [
      {
        question: "How do you prevent hallucinations or unexpected costs?",
        answer:
          "Every AI workflow is built with structured outputs, retrieval grounding, rate limits, and automated evaluation checks.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
