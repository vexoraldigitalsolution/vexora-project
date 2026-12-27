# Pages, Routing & Data Flow (Phases 3–8)

## App Router Route Map

| Route | Phase | File | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | Phase 4 | `src/app/page.tsx` | Complete Homepage (Hero, Services, Featured Work, Testimonials, CTA) |
| `/services` | Phase 5 | `src/app/services/page.tsx` | Full services catalog |
| `/services/[slug]` | Phase 5 | `src/app/services/[slug]/page.tsx` | Individual service details, deliverables, FAQ |
| `/portfolio` | Phase 6 | `src/app/portfolio/page.tsx` | Filterable portfolio grid |
| `/portfolio/[slug]` | Phase 6 | `src/app/portfolio/[slug]/page.tsx` | Case study (challenge, solution, metrics, stack) |
| `/about` | Phase 7 | `src/app/about/page.tsx` | Company story, mission, team, values |
| `/pricing` | Phase 7 | `src/app/pricing/page.tsx` | Service packages, comparison, FAQ |
| `/blog` | Phase 7 | `src/app/blog/page.tsx` | Articles & insights listing |
| `/blog/[slug]` | Phase 7 | `src/app/blog/[slug]/page.tsx` | Article detail page |
| `/legal/privacy-policy` | Phase 7 | `src/app/legal/privacy-policy/page.tsx` | Privacy policy |
| `/legal/terms-of-service` | Phase 7 | `src/app/legal/terms-of-service/page.tsx` | Terms of service |
| `/contact` | Phase 8 | `src/app/contact/page.tsx` | Contact details + enquiry form |
| `POST /api/contact` | Phase 8 | `src/app/api/contact/route.ts` | Validates and dispatches enquiries |

## Layout Shell (Phase 3)

- `src/app/layout.tsx` mounts `<Navbar />` above `<main>{children}</main>` and `<Footer />` below.
- Navigation links are centralized in `src/data/site.ts` so desktop navbar, mobile drawer, and footer stay in sync.

## Contact & Enquiry Flow (Phase 8)

1. User fills `ContactForm` (`name`, `email`, `company`, `service`, `budget`, `message`).
2. Client validates required fields and disables submit while pending.
3. `POST /api/contact` validates payload server-side, verifies anti-spam token (Cloudflare Turnstile / honeypot), and sends notification email (or forwards to Laravel in Phase 12).
4. Form displays a clear confirmation or actionable error message.
