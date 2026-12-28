# Cloudflare Deployment Guide (Phase 11)

Vexora is configured for **Cloudflare Workers** using `@opennextjs/cloudflare` and `wrangler`.

## Active Configuration

- **Config:** `wrangler.jsonc` (`name: "vexora-project"`, `main: ".open-next/worker.js"`, `assets: ".open-next/assets"`)
- **Adapter:** `open-next.config.ts` (`@opennextjs/cloudflare`)
- **Build Command:** `npx opennextjs-cloudflare build` *(or `npm run cf:build`)*
- **Deploy Command:** `npx wrangler deploy` *(or `npm run cf:deploy`)*

## Required Environment Variables (Cloudflare Dashboard)

Set these in **Workers & Pages → vexora-project → Settings → Variables and Secrets**:

- `NEXT_PUBLIC_SITE_URL` — Production URL (e.g. `https://vexora-project.<subdomain>.workers.dev` or custom domain)
- `NEXT_PUBLIC_SITE_NAME` — `Vexora`
- `CONTACT_RECIPIENT_EMAIL` — Destination inbox for enquiries
- `RESEND_API_KEY` — Email provider API key (optional)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile bot protection (optional)
- `LARAVEL_API_BASE_URL` & `LARAVEL_API_TOKEN` — Added when connecting Phase 12 Laravel Backend

## Pre-Deployment Verification

1. Run `npm test && npm run typecheck && npm run lint`.
2. Run `npm run cf:build` to verify `.open-next/worker.js` builds cleanly.
3. Verify live `/sitemap.xml`, `/robots.txt`, `/services`, `/portfolio`, `/blog`, and `POST /api/contact` after deployment.
