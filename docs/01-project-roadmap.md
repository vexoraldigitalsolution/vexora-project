# 12-Phase Project Roadmap

This document tracks every phase of the Vexora web platform, its goals, key deliverables, and definition of done.

---

## Phase 1: Repository Audit & Setup
- **Goal:** Establish a clean, version-controlled Next.js + TypeScript + Tailwind CSS workspace.
- **Deliverables:**
  - `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`
  - Complete `src/`, `public/`, `tests/`, and `docs/` folder structure
  - `npm install` verified and `npm run dev` / `npm run typecheck` passing
- **Done when:** Clean git baseline, dependencies installed, dev server starts without errors.

## Phase 2: Brand Identity & Design System
- **Goal:** Define Vexora's visual language, tokens, and reusable UI primitives.
- **Deliverables:**
  - Color palette, typography scale, spacing, and radius tokens in `src/app/globals.css`
  - Font setup in `src/app/layout.tsx`
  - UI primitives in `src/components/ui/`: `Button`, `Card`, `Badge`, `Container`, `SectionHeading`
- **Done when:** All UI primitives are typed, accessible, and documented in `03-design-system.md`.

## Phase 3: Navbar, Footer & Layout
- **Goal:** Build the persistent shell and responsive navigation.
- **Deliverables:**
  - `Navbar.tsx` (desktop links, active states, CTA button)
  - `MobileMenu.tsx` (accessible drawer/toggle for small screens)
  - `Footer.tsx` (brand summary, navigation columns, legal links, copyright)
  - Integration in `src/app/layout.tsx`
- **Done when:** Navigation works across all viewports with keyboard accessibility.

## Phase 4: Complete Homepage
- **Goal:** Build the primary landing experience at `/`.
- **Deliverables:**
  - `HeroSection`, `ServicesGrid`, `FeaturedWork`, `Testimonials`, `CtaBanner` in `src/components/sections/`
  - Composed in `src/app/page.tsx`
- **Done when:** Homepage is responsive, fast, and links cleanly to Services, Portfolio, Pricing, and Contact.

## Phase 5: Services & Service Details
- **Goal:** Showcase all Vexora services and individual service deep-dives.
- **Deliverables:**
  - Typed catalog in `src/data/services.ts`
  - `/services` (`src/app/services/page.tsx`)
  - `/services/[slug]` (`src/app/services/[slug]/page.tsx`) with `generateStaticParams` and `generateMetadata`
- **Done when:** Every service has a working detail page and 404 handling for unknown slugs.

## Phase 6: Portfolio & Case Studies
- **Goal:** Present client work, outcomes, and technical case studies.
- **Deliverables:**
  - Typed case studies in `src/data/portfolio.ts`
  - `/portfolio` (`src/app/portfolio/page.tsx`) with category filtering
  - `/portfolio/[slug]` (`src/app/portfolio/[slug]/page.tsx`)
- **Done when:** Portfolio listing and case study detail pages render cleanly with metrics and visuals.

## Phase 7: About, Pricing, Blog & Legal Pages
- **Goal:** Complete all secondary content, commercial, and compliance pages.
- **Deliverables:**
  - `/about` (`src/app/about/page.tsx`)
  - `/pricing` (`src/app/pricing/page.tsx`) backed by `src/data/pricing.ts`
  - `/blog` & `/blog/[slug]` backed by `src/data/blog.ts`
  - `/legal/privacy-policy` & `/legal/terms-of-service`
- **Done when:** All routes resolve with proper headings, metadata, and responsive layouts.

## Phase 8: Contact Form & Enquiry System
- **Goal:** Capture and validate client enquiries reliably.
- **Deliverables:**
  - `ContactForm.tsx` in `src/components/forms/` with client-side validation and loading/success/error states
  - `POST /api/contact` in `src/app/api/contact/route.ts` with server-side validation, spam protection (Cloudflare Turnstile / honeypot), and email delivery (e.g., Resend)
  - `/contact` page
- **Done when:** Valid submissions succeed end-to-end; invalid/spam submissions return clear errors.

## Phase 9: SEO & Performance
- **Goal:** Maximize search visibility and Core Web Vitals.
- **Deliverables:**
  - Per-page `metadata` & Open Graph / Twitter cards
  - `src/app/sitemap.ts` and `src/app/robots.ts`
  - Structured data (JSON-LD Organization / Service / Article)
  - Image, font, and bundle optimization
- **Done when:** Lighthouse SEO and Performance scores meet target thresholds (>= 95).

## Phase 10: Testing & Bug Fixing
- **Goal:** Verify correctness, responsiveness, accessibility, and edge cases.
- **Deliverables:**
  - Unit/component tests in `tests/`
  - Cross-browser & mobile viewport QA
  - Broken link, 404, form validation, and `npm run lint` / `npm run typecheck` / `npm run build` checks
- **Done when:** Zero TypeScript/ESLint errors and all test suites pass.

## Phase 11: Cloudflare Deployment
- **Goal:** Deploy the production application to Cloudflare.
- **Deliverables:**
  - Cloudflare Pages or OpenNext worker configuration
  - Production environment variables & custom domain DNS/SSL
  - CI/CD preview & production deployments
- **Done when:** Live production URL serves all pages and `/api/contact` works in production.

## Phase 12: Future Laravel Backend & Admin Dashboard
- **Goal:** Transition static `src/data/*` and `/api/contact` to a Laravel API + Admin Dashboard.
- **Deliverables:**
  - Laravel REST API (`/api/v1/services`, `/portfolio`, `/blog`, `/pricing`, `/enquiries`)
  - Admin Dashboard for managing content and viewing enquiries
  - `src/lib/api-client.ts` adapter wired to `LARAVEL_API_BASE_URL`
- **Done when:** Frontend dynamically consumes Laravel API content and stores enquiries in the Laravel database.
