# SoftDevSol

Marketing website for SoftDevSol, a software development agency.

Built with Next.js 14 (App Router), React 18, Tailwind CSS 3, Framer Motion and lucide-react.

## Pages

- `/` — video hero, services, selected work, process
- `/about` — story, values, process
- `/services` — capabilities, engagement models
- `/work` and `/work/[slug]` — case studies
- `/contact` — project enquiry form (posts to `/api/contact`)

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Before launch

- Replace the placeholder stats and sample case studies in `lib/site.ts`.
- Set `NEXT_PUBLIC_SITE_URL` to the production domain (used for metadata, sitemap and robots).
- Wire `app/api/contact/route.ts` to an email provider or CRM; it currently validates and acknowledges enquiries without sending them anywhere.
