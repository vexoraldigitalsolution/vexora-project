# Folder Structure & Architecture

This project uses the **Next.js App Router** (`src/app/`) with a clean separation between UI components, domain data, shared utilities, and documentation.

```text
vexora-project-3/
├── .env.example                 # Environment variable template
├── .gitignore                   # Git ignore rules
├── next.config.ts               # Next.js configuration (Cloudflare-ready)
├── package.json                 # Dependencies and npm scripts
├── postcss.config.mjs           # PostCSS + Tailwind CSS v4 plugin
├── tsconfig.json                # TypeScript config with @/* -> ./src/*
├── README.md                    # Project overview and quick start
│
├── docs/                        # Project & phase documentation
│   ├── README.md                # Documentation index
│   ├── 01-project-roadmap.md    # 12-phase roadmap & acceptance criteria
│   ├── 02-folder-structure.md   # This file
│   ├── 03-design-system.md      # Brand identity & UI tokens (Phase 2)
│   ├── 04-pages-and-routing.md  # Routes, layouts, and forms (Phases 3–8)
│   ├── 05-seo-performance-testing.md # SEO & QA guide (Phases 9–10)
│   ├── 06-cloudflare-deployment.md   # Cloudflare deploy guide (Phase 11)
│   └── 07-laravel-backend-spec.md    # Future Laravel API & Admin (Phase 12)
│
├── public/                      # Static assets served from /
│   ├── icons/                   # Favicons, SVG icons, brand marks
│   └── images/                  # Hero, portfolio, team, and blog images
│
├── src/
│   ├── app/                     # Next.js App Router routes & layouts
│   │   ├── globals.css          # Tailwind import & design tokens
│   │   ├── layout.tsx           # Root layout (Navbar, Footer, fonts)
│   │   ├── page.tsx             # Homepage (/)
│   │   ├── robots.ts            # /robots.txt generator
│   │   ├── sitemap.ts           # /sitemap.xml generator
│   │   ├── about/page.tsx       # /about
│   │   ├── api/contact/route.ts # POST /api/contact enquiry handler
│   │   ├── blog/
│   │   │   ├── page.tsx         # /blog
│   │   │   └── [slug]/page.tsx  # /blog/:slug
│   │   ├── contact/page.tsx     # /contact
│   │   ├── legal/
│   │   │   ├── privacy-policy/page.tsx   # /legal/privacy-policy
│   │   │   └── terms-of-service/page.tsx # /legal/terms-of-service
│   │   ├── portfolio/
│   │   │   ├── page.tsx         # /portfolio
│   │   │   └── [slug]/page.tsx  # /portfolio/:slug
│   │   ├── pricing/page.tsx     # /pricing
│   │   └── services/
│   │       ├── page.tsx         # /services
│   │       └── [slug]/page.tsx  # /services/:slug
│   │
│   ├── components/
│   │   ├── forms/               # Interactive forms (ContactForm)
│   │   ├── layout/              # Navbar, Footer, MobileMenu
│   │   ├── sections/            # Page sections (Hero, ServicesGrid, etc.)
│   │   └── ui/                  # Design system primitives (Button, Card, etc.)
│   │
│   ├── data/                    # Static typed datasets (Phases 3–7)
│   │   ├── blog.ts
│   │   ├── portfolio.ts
│   │   ├── pricing.ts
│   │   ├── services.ts
│   │   └── site.ts
│   │
│   ├── lib/                     # Shared helpers & API adapters
│   │   ├── api-client.ts        # Laravel API boundary (Phase 12)
│   │   └── cn.ts                # Classname utility
│   │
│   └── types/
│       └── index.ts             # Shared TypeScript interfaces
│
└── tests/                       # Automated tests (Phase 10)
    └── README.md
```

## Key Architectural Principles

1. **Data Abstraction (`src/data/` + `src/lib/api-client.ts`):**
   Pages consume typed data functions/arrays rather than hardcoding copy in JSX. This makes Phase 12 (switching to a Laravel backend) a clean swap in the data layer without rewriting page components.
2. **Design System First (`src/components/ui/` + `src/app/globals.css`):**
   Shared primitives enforce consistent spacing, typography, and colors across all 12 phases.
3. **Edge/Cloudflare Friendly:**
   No Node-only filesystem dependencies in runtime routes; `next.config.ts` keeps image optimization compatible with Cloudflare Pages/OpenNext.
