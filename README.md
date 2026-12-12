# MoniDey website

The public website for MoniDey, a personal finance management application.
**Tagline:** Smart budgeting for your everyday life.

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Plain CSS with design tokens in `app/globals.css` (no UI framework)
- Plus Jakarta Sans through `next/font`
- Framer Motion for the mobile menu and the interactive budget card
- React Hook Form on the client, Zod on the server
- Form submissions are written to `./data/*.jsonl` on the server. No third-party
  service is connected yet.

## Commands

```bash
npm install
npm run dev       # http://127.0.0.1:3000
npm run build
npm start
npm run check     # TypeScript
```

## Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, sitemap and robots. Use the final domain. |
| `NEXT_PUBLIC_SITE_INDEXABLE` | `"true"` allows indexing. Anything else returns `Disallow: /` in robots.txt and `noindex` metadata. |
| `CONTACT_WEBHOOK_URL` | Server-only. When set, each contact message is forwarded as JSON. |
| `EARLY_ACCESS_WEBHOOK_URL` | Server-only. Same for early access requests. |

Never put a private key in a `NEXT_PUBLIC_` variable.

### Connecting email delivery later

Form submissions are validated, rate-limited and stored on the server. To deliver
them by email, set one of the webhook variables above to an endpoint from your
provider (for example an email API or an automation tool). The endpoint receives:

```json
{ "name": "...", "email": "...", "topic": "...", "message": "...", "receivedAt": "..." }
```

The interface then reports that the message was sent. Without a webhook it reports
honestly that the message was recorded only.

## Structure

```
app/
  layout.tsx          fonts, metadata, header + footer
  page.tsx            homepage
  features/           product walkthrough, status labels
  about/              brand story, editable in lib/content/about.ts
  contact/            contact page
  early-access/       early access request page
  privacy/ terms/     draft legal documents
  api/contact/        POST endpoint
  api/early-access/   POST endpoint
  sitemap.ts robots.ts
components/
  layout/             header, footer, brand mark
  sections/           homepage sections
  product/            phone and dashboard mockups, budget explorer
  forms/              contact and early access forms
  legal/              legal document shell
  ui/                 icons
lib/
  site.ts             site config, navigation, metadata helper
  sample-data.ts      illustrative figures used in the mockups
  validation.ts       Zod schemas shared by client types and the API
  submissions.ts      storage, optional webhook, rate limit
  content/about.ts    editable about page copy
app/css/              layout, mockups, homepage and inner page styles
```

## Content that needs owner input

These places use honest placeholders and must be filled before launch:

- `lib/content/about.ts` – company name, contact details, team information
- `app/privacy/page.tsx` – legal entity, address, retention periods, providers
- `app/terms/page.tsx` – entity, liability, governing law
- `components/layout/SiteFooter.tsx` – no social or contact links are invented

Every product screen uses sample data and is labelled as illustrative. The goals
feature is marked "in development, verification pending" throughout.

## Notes

- The site is designed mobile-first. The phone and dashboard mockups scale with
  container queries and are real HTML/CSS, not images.
- Marketing sections are visible without JavaScript. Motion is limited to real
  interactions.
- Set `NEXT_PUBLIC_SITE_INDEXABLE=true` only when the site is ready for indexing.
# monidey.app
