# Cloudflare Deployment Guide (Phase 11)

Vexora is structured to deploy cleanly to **Cloudflare**.

## Deployment Options

1. **Cloudflare Workers / OpenNext (`@opennextjs/cloudflare`):**
   - Recommended when using Next.js SSR, Route Handlers (`/api/contact`), and dynamic routes.
   - Build & preview with `wrangler` and deploy via GitHub Actions or Cloudflare dashboard.
2. **Cloudflare Pages (Static Export):**
   - If `output: "export"` is used in `next.config.ts`, `/api/contact` must be handled by a Cloudflare Pages Function (`functions/api/contact.ts`) or external Laravel endpoint.

## Required Environment Variables (Cloudflare Dashboard)

Set these in Cloudflare Project Settings → Environment Variables (Production & Preview):

- `NEXT_PUBLIC_SITE_URL` — e.g. `https://vexora.com`
- `NEXT_PUBLIC_SITE_NAME` — `Vexora`
- `CONTACT_RECIPIENT_EMAIL` — Destination inbox for enquiries
- `RESEND_API_KEY` — Email provider API key (if sending from Next.js/Worker)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile bot protection
- `LARAVEL_API_BASE_URL` & `LARAVEL_API_TOKEN` — Added in Phase 12

## Pre-Deployment Verification

1. Run `npm run typecheck && npm run lint && npm run build`.
2. Verify `.env.example` matches all variables configured in Cloudflare.
3. Test live `/sitemap.xml`, `/robots.txt`, and `/api/contact` after deployment.
