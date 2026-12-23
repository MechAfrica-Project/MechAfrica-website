# MechAfrica Public Website

Premium, SEO-friendly public marketing website for **MechAfrica** — a digital agricultural services platform in Ghana connecting **farmers**, **service providers**, and **field agents** through **mobile apps**, **offline-first workflows**, and **USSD** access.

## Tech

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (tasteful, accessibility-aware motion)

## Routes

- `/` — Home
- `/about` — About
- `/how-it-works` — How It Works
- `/solutions/farmers` — For Farmers
- `/solutions/service-providers` — For Service Providers
- `/solutions/agents` — For Agents (coming soon framing)
- `/impact` — Impact
- `/download` — Download / Access
- `/faq` — FAQ
- `/contact` — Contact
- `/legal/terms` — Terms (coming soon)
- `/legal/privacy` — Privacy (coming soon)

Legacy routes like `/about-us` and `/contact-us` redirect to the new paths.

## Quickstart

This repo uses **pnpm**.

```bash
corepack pnpm install
corepack pnpm dev
```

Build:

```bash
corepack pnpm build
corepack pnpm start
```

## Editing content (single source of truth)

Update these values in:

- `src/content/site-config.ts`
  - App store links (farmers/provider)
  - USSD code + `tel:` link
  - Contact details
  - Partner text
  - Metrics placeholders
  - Testimonials placeholders
  - FAQ items
  - Farmer service categories

## Images and screenshots

- Image prompts checklist: `docs/image-prompts.md`
- Copy audit summary: `COPY_AUDIT_SUMMARY.md`
- Optional marketing photos (drop into `public/images/marketing/`):
  - `home-hero.png` (Home hero background, optional)
  - `farmers.png`, `providers.png`, `agents.png`, `impact.png` (page hero photos)
- App screenshots carousel (Download page):
  - Add PNGs to `public/images/screenshots/`
  - Update labels/copy in `src/content/site-config.ts` (`downloadScreenshots`)

## Components structure

- `src/components/site/*` — global layout components (Navbar/Footer, store + USSD buttons)
- `src/components/marketing/*` — reusable marketing blocks (section headers, accordion, carousel, diagrams)
- `src/components/marketing/sections/home/*` — Home page sections

## Contact form

- UI: `src/components/marketing/ContactForm.tsx`
- API handler: `src/app/api/contact/route.ts`

- Topics, limits and email layout: `src/lib/contact.ts`

Messages are emailed through [Resend](https://resend.com). Until `RESEND_API_KEY` is set, the form tells visitors their message wasn't sent and offers to open it in their email app.

| Variable | Needed | What it is |
|---|---|---|
| `RESEND_API_KEY` | Yes | API key from the Resend dashboard |
| `RESEND_FROM_EMAIL` | Yes, in production | Sender address on a domain verified in Resend |
| `CONTACT_EMAIL` | No | Who receives messages. Defaults to the address in `src/content/site-config.ts` |

Visitors' addresses are set as reply-to, so replying to the email answers them directly.

## SEO

- Global metadata: `src/app/layout.tsx`
- Per-page metadata: each page under `src/app/(client)/**/page.tsx`
- Sitemap: `src/app/sitemap.ts`
- Robots: `src/app/robots.ts`
- OG/Twitter images: `src/app/opengraph-image.tsx`, `src/app/twitter-image.tsx`

