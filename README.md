# SoftDevSol

Marketing website for SoftDevSol, a software development agency.

Built with Next.js 14 (App Router), React 18, Tailwind CSS 3, Framer Motion and lucide-react. Every page uses the same full-screen video hero design.

## Pages

- `/` — video hero, services, selected work, process, testimonials, FAQ
- `/about` — story, stats, values, process
- `/services` and `/services/[slug]` — capabilities, engagement models, per-service detail pages
- `/work` and `/work/[slug]` — case studies
- `/insights` and `/insights/[slug]` — blog articles
- `/careers` — open roles and perks
- `/contact` — project enquiry form (posts to `/api/contact`) and FAQ
- `/privacy`, `/terms` — legal pages
- Also: 404 page, sitemap, robots.txt, Open Graph image, favicon

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in values
pnpm dev
```

Open http://localhost:3000.

## Content

- Site data (services, case studies, stats, testimonials, FAQ, jobs): `lib/site.ts`
- Blog posts: `lib/posts.ts`

## Before launch

- Replace the placeholder stats, sample case studies and testimonials in `lib/site.ts` with real, approved content.
- Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` so contact enquiries are emailed. Without them the form still works but enquiries are not delivered.
- Have the Privacy and Terms text reviewed by a legal professional.
