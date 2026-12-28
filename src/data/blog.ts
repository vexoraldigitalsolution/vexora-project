import type { BlogPost } from "@/types";

// Phase 7: Blog posts data (replaced/augmented by Laravel API in Phase 12)
export const blogPosts: BlogPost[] = [
  {
    slug: "nextjs-on-cloudflare-workers-guide",
    title: "Deploying Next.js 15 App Router on Cloudflare Workers",
    category: "Engineering",
    readTime: "5 min read",
    publishedAt: "2026-12-10",
    author: "Vexora Engineering",
    excerpt:
      "How we configure OpenNext, Wrangler, and static/dynamic caching to run full-stack Next.js apps on Cloudflare's global edge.",
    content: [
      "Running Next.js on Cloudflare Workers gives product teams global low-latency execution without managing origin servers or cold-start-heavy containers.",
      "With @opennextjs/cloudflare, static routes are served directly from Cloudflare Assets while dynamic Route Handlers and server-rendered pages execute inside the Workers runtime.",
      "Key lessons from our production deployments include keeping client bundles lean, guarding dev-only runtime hooks in next.config.ts, and matching Worker names cleanly in wrangler.jsonc.",
    ],
  },
  {
    slug: "design-tokens-tailwind-v4",
    title: "Structuring Scalable Design Tokens with Tailwind CSS v4",
    category: "Design Systems",
    readTime: "4 min read",
    publishedAt: "2026-11-24",
    author: "Vexora Design Team",
    excerpt:
      "Why CSS-first design tokens and small UI primitives eliminate visual drift across growing web applications.",
    content: [
      "Most UI inconsistency happens when teams duplicate color hex codes and spacing rules across dozens of feature components.",
      "By defining semantic CSS custom properties (--background, --surface, --primary, --muted) and mapping them through Tailwind v4 @theme inline, every component inherits a single source of truth.",
      "Pairing tokens with five core primitives — Container, SectionHeading, Button, Card, and Badge — lets teams ship new pages in hours instead of days.",
    ],
  },
  {
    slug: "decoupled-nextjs-laravel-architecture",
    title: "Why We Pair Next.js Frontends with Laravel Backends",
    category: "Architecture",
    readTime: "6 min read",
    publishedAt: "2026-11-05",
    author: "Vexora Engineering",
    excerpt:
      "Combining edge-rendered React UX with Laravel's mature ecosystem for auth, queues, billing, and admin dashboards.",
    content: [
      "Startups often face a false choice between fast marketing/frontend iteration and a battle-tested backend framework.",
      "Pairing a Next.js App Router frontend on Cloudflare with a Laravel REST API gives you sub-second edge rendering on the front and Laravel's queues, migrations, policies, and admin tooling on the back.",
      "By isolating data fetching behind a typed api-client.ts layer from day one, teams can launch with static seed data and connect Laravel endpoints without rewriting UI components.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
