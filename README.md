# SoftDevSol

Website for SoftDevSol, a custom software development company.

Built with Next.js 14 (App Router), React 18, Tailwind CSS 3, Framer Motion and lucide-react. Every page uses the same full-screen video hero design.

## Pages

- `/` — hero, tech marquee, services, who it is for, why SoftDevSol, process, engagement models, medical billing, first two weeks, FAQs
- `/services` and `/services/[slug]` — six services with detail pages
- `/medical-billing-rcm` — medical billing and revenue cycle management (early access)
- `/industries`, `/portfolio`, `/faqs`
- `/about-us`, `/why-choose-us`, `/our-process`, `/careers`, `/insights` (blog)
- `/contact-us` — consultation and requirements form (posts to `/api/contact`)
- `/privacy-policy`, `/terms`, `/cookie-policy`
- Also: 404 page, sitemap, robots.txt, Open Graph image, favicon, redirects from old URLs

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in values
pnpm dev
```

Open http://localhost:3000.

## Content

- Site content (services, industries, FAQs, process, roles): `lib/site.ts`
- Blog posts: `lib/posts.ts`

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` so contact enquiries are emailed. Without them the form still works but enquiries are not delivered.
- Have the Privacy, Terms and Cookie policies reviewed by a legal professional.
- Add case studies to the portfolio once clients give written permission.
