# SEO, Performance & Testing (Phases 9–10)

## Phase 9: SEO & Performance Checklist

- **Metadata:** Every page exports `metadata` or `generateMetadata()` with unique `title`, `description`, `openGraph`, and `twitter` fields.
- **Crawling:**
  - `src/app/sitemap.ts` generates `/sitemap.xml` (including dynamic `/services/*`, `/portfolio/*`, `/blog/*` slugs).
  - `src/app/robots.ts` generates `/robots.txt`.
- **Structured Data:** Add JSON-LD (`Organization`, `Service`, `Article`) on relevant pages.
- **Performance:**
  - Use `next/font` for zero-CLS font loading.
  - Keep client components (`"use client"`) small and leaf-level so pages remain Server Components by default.
  - Optimize images (WebP/AVIF, explicit dimensions).

## Phase 10: Testing & QA Checklist

- **Static Checks:**
  - `npm run typecheck` (`tsc --noEmit`)
  - `npm run lint` (`next lint`)
  - `npm run build` (verify all routes compile and prerender cleanly)
- **Functional & UI QA:**
  - All navigation links, mobile drawer, and footer links resolve (no 404s).
  - Dynamic routes return `notFound()` for invalid slugs.
  - Contact form handles empty fields, invalid email, network failure, and valid submission.
  - Responsive checks at `375px` (mobile), `768px` (tablet), and `1280px+` (desktop).
  - Keyboard navigation (`Tab`, `Enter`, `Escape`) and screen-reader labels.
