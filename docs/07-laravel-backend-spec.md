# Future Laravel Backend & Admin Dashboard Spec (Phase 12)

Phase 12 introduces a decoupled **Laravel** backend and Admin Dashboard while keeping the Next.js frontend fast on Cloudflare.

## Planned Architecture

```text
[Cloudflare / Next.js Frontend]  <-- HTTPS JSON (Bearer / API Token) -->  [Laravel REST API + Admin Panel]
                                                                                  │
                                                                           [MySQL / PostgreSQL]
```

## Planned Laravel API Endpoints (`/api/v1`)

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/services` | List active services |
| `GET` | `/api/v1/services/{slug}` | Single service detail |
| `GET` | `/api/v1/portfolio` | List published case studies (filterable by category) |
| `GET` | `/api/v1/portfolio/{slug}` | Single case study detail |
| `GET` | `/api/v1/blog` | Paginated blog posts |
| `GET` | `/api/v1/blog/{slug}` | Single blog post |
| `GET` | `/api/v1/pricing` | Active pricing tiers |
| `POST` | `/api/v1/enquiries` | Store contact form enquiry & trigger notification |

## Admin Dashboard Modules

- **Enquiries Inbox:** View, filter, mark status (`new`, `contacted`, `archived`), and add internal notes.
- **Services & Pricing Manager:** CRUD for services, features, and pricing tiers.
- **Portfolio & Case Studies Manager:** CRUD with image uploads and metrics.
- **Blog / CMS Manager:** Draft/publish workflow, categories, and SEO metadata fields.
- **Site Settings:** Contact email, social links, and announcement banner.

## Frontend Integration Plan (`src/lib/api-client.ts`)

1. Set `LARAVEL_API_BASE_URL` and `LARAVEL_API_TOKEN` in `.env.local` / Cloudflare.
2. Update `src/lib/api-client.ts` with typed fetch helpers and Next.js cache/revalidation (`next: { revalidate: 60 }`).
3. Swap `src/data/*` imports in pages to call the `api-client` with static fallback if needed.
4. Update `src/app/api/contact/route.ts` to forward validated enquiries to `POST /api/v1/enquiries`.
