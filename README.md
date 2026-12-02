# Avid Partners website

Marketing site for Avid Partners, Kathmandu. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, `next-intl` (English and Nepali). Design decisions are in [DESIGN_PLAN.md](DESIGN_PLAN.md).

## Setup

Requires Node 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # every value is optional
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript |
| `npm run check:images` | Every image exists, is credited and has alt text (`-- --online` also checks source links) |
| `npm run maps` | Regenerate the network map SVGs and point positions |

## Deploying to Vercel

1. Import the repository. The framework preset (Next.js) needs no changes.
2. Add environment variables under Project Settings.
3. Set `SITE_URL` to the real domain.

Pages are statically generated, so **redeploy after changing an environment variable**.

## Environment variables

A missing value never produces a fake one. The feature hides or shows a fallback.

| Variable | Used for | When empty |
|---|---|---|
| `SITE_URL` | Canonicals, sitemap, hreflang, Open Graph | Vercel's production URL, else `localhost:3000` |
| `LEAD_WEBHOOK_URL` | Receives contact, call-to-action band and pop-up leads | Those forms say the message was **not sent**; the pop-up offers the consultation form |
| `LEAD_WEBHOOK_TOKEN` | Sent as `Authorization: Bearer …` | No header |
| `CONSULTATION_WEBHOOK_URL` | Receives the "Book a consultation" franchise form | Falls back to `LEAD_WEBHOOK_URL` |
| `CONSULTATION_WEBHOOK_TOKEN` | Bearer token for that webhook | No header |
| `CONTACT_EMAIL`, `CONTACT_PHONE` | Footer, contact page, form fallback, JSON-LD | "To be confirmed" |
| `WHATSAPP_NUMBER` | Floating button and contact link (include country code) | No button |
| `OFFICE_STREET_ADDRESS`, `OFFICE_HOURS` | Contact page, JSON-LD | "Kathmandu, Nepal" and "To be confirmed" |
| `BOOKING_URL` | Cal.com or Calendly inline embed, under the two franchise options on Contact | No calendar |
| `MAP_EMBED_URL` | Google Maps "Embed a map" `src` | Static map of Nepal and a Google Maps link to Kathmandu |
| `VIDEO_URL` | YouTube or Vimeo, click to load | Poster reading "Video to follow" |
| `CHAT_PROVIDER` (`crisp` / `tidio`), `CHAT_ID` | Live chat, loaded after interaction or idle | No chat |
| `GA4_ID`, `HOTJAR_ID` | Analytics, only after consent | No analytics, no cookie banner |
| `SOCIAL_LINKEDIN_URL`, `SOCIAL_FACEBOOK_URL`, `SOCIAL_INSTAGRAM_URL`, `SOCIAL_YOUTUBE_URL` | Footer links, JSON-LD `sameAs` | Link omitted |
| `SOCIAL_FEED_EMBED_URL` | Footer feed slot | Hidden |

All of them are read in one place: [src/config/site.ts](src/config/site.ts).

## Leads, CRM and automation

The three general forms (contact page, amber call-to-action band, pop-up) post to a server action that validates with zod, drops honeypot hits, rate-limits (5 per 10 minutes per IP) and forwards JSON to `LEAD_WEBHOOK_URL`:

```json
{
  "source": "contact | cta-band | popup",
  "locale": "en | ne",
  "page": "/contact",
  "submittedAt": "ISO 8601",
  "lead": { "name": "", "email": "", "phone": "", "company": "", "role": "", "country": "", "service": "", "budget": "", "message": "" }
}
```

`company`, `role`, `country` and `budget` are sent by the contact form only. Any non-2xx reply (or no reply within 8 s) shows the visitor an error and keeps what they typed.

- **n8n:** add a *Webhook* node (POST), use its production URL as `LEAD_WEBHOOK_URL`, check the bearer token with Header Auth, then connect a HubSpot, Zoho CRM or Salesforce node. Map `lead.email` to the contact's email.
- **Zapier:** *Webhooks by Zapier → Catch Hook*, then a CRM "Create or update contact" action.
- **Make:** *Webhooks → Custom webhook*, then the CRM module.
- **HubSpot directly:** HubSpot's Forms API expects its own payload shape, so put one of the tools above in between.
- **ERP / inventory / custom API:** out of scope. Branch from the same workflow.

The rate limiter is held in memory, so each serverless instance counts separately. For stronger protection add Vercel's firewall rules or a shared store.

## Book a consultation (franchise form)

Every "Book a consultation" button opens one form with two routes, **Buy a franchise** and **Develop your own franchise**. It posts to `CONSULTATION_WEBHOOK_URL`. The address is set in `.env.local`, which is not committed: **add the same variable in Vercel before going live.**

```json
{
  "source": "consultation",
  "franchiseType": "buy | develop",
  "franchiseTypeLabel": "Buy a franchise",
  "service": "service name, if opened from a service page",
  "locale": "en | ne",
  "page": "/contact",
  "submittedAt": "ISO 8601",
  "lead": { "name": "", "phone": "", "email": "", "city": "", "sector": "", "timeline": "", "contactMethod": "", "preferredDate": "YYYY-MM-DD", "preferredTime": "", "message": "" }
}
```

| Route | Extra fields in `lead` |
|---|---|
| `buy` | `targetLocation`, `brand`, `budget`, `space` |
| `develop` | `businessName`, `outlets`, `yearsOperating`, `businessLink`, `targetMarkets` |

Dropdown answers arrive as English text in both languages. Optional fields arrive as empty strings. In an n8n expression the body is under `body`, for example `{{ $json.body.lead.name }}`. The visitor sees success only when the workflow answers with a 2xx status, so keep it active.

Options and field choices: [src/content/consultation.ts](src/content/consultation.ts). Validation: [src/lib/consultation-schema.ts](src/lib/consultation-schema.ts).

## Analytics

GA4 and Hotjar load only after "Accept". Events: `cta_click`, `consultation_open`, `form_submit`, `booking_open`, `booking_scheduled`, `whatsapp_click`, `chat_open`, `search_open`. Add `data-track="cta_click" data-label="…"` to any new button. Reporting lives in GA4.

`booking_scheduled` relies on messages posted by the booking tool. Verify it with the real Calendly or Cal.com account; `booking_open` is recorded when the calendar is opened in a new tab.

## Editing content

Copy lives in typed files, separate from layout. `l("English", "नेपाली")` holds both languages together.

| File | Contents |
|---|---|
| [src/content/messages/en.ts](src/content/messages/en.ts), [ne.ts](src/content/messages/ne.ts) | Interface text, section headings |
| [src/content/services.ts](src/content/services.ts) | Six service pages and FAQs |
| [src/content/sectors.ts](src/content/sectors.ts) | Six sectors and every capability |
| [src/content/portfolio.ts](src/content/portfolio.ts) | Malls, clients, retail brands, case-study fields |
| [src/content/company.ts](src/content/company.ts) | Tagline, USPs, process, vision, mission, values, network, budget bands |
| [src/content/legal.ts](src/content/legal.ts) | Privacy, Terms, Cookies |
| [src/content/images.ts](src/content/images.ts) | Alt text |
| [src/content/team.ts](src/content/team.ts) | Team (empty until real people are supplied) |

- **Case study:** fill `challenge`, `approach` and `outcome` for a project in `portfolio.ts`. A "Case study" disclosure then appears on its Work entry.
- **Team:** add people to `team.ts`, photos to `public/team/`, then set `flags.showTeam = true` in `site.ts`.
- **Photos:** replace the file in `public/images/`, update its width, height and blur placeholder in `image-manifest.ts`, its alt text in `images.ts` and its row in `CREDITS.md`.

## Real client logos

Put a transparent SVG, PNG or WebP in `public/clients/`, named by slug (`civil-mall.svg`, `himalayan-java.png`, `h-and-m.svg`), and rebuild. It replaces the typographic wordmark everywhere, greyscale with colour on hover. Only add logos Avid has permission to show.

## Checklist: what the client still needs to supply or approve

Contact and integrations
- [ ] Contact email and phone
- [ ] Office street address
- [ ] Office hours
- [ ] WhatsApp number
- [ ] Booking link (Cal.com or Calendly), optional
- [ ] `CONSULTATION_WEBHOOK_URL` added in Vercel, and one test submission checked in n8n
- [ ] Approval of the franchise form options and wording
- [ ] Google Maps embed URL
- [ ] Lead webhook (n8n / Zapier / Make) and which CRM it feeds
- [ ] Live chat provider and ID
- [ ] GA4 and Hotjar IDs
- [ ] Social profile URLs and, if wanted, a feed embed
- [ ] Production domain (`SITE_URL`)
- [ ] Video

Content and approvals
- [ ] **Tagline approval** ("Planned with rigour. Opened with you.")
- [ ] **Success-fee model**: confirm the wording on Home, service FAQs, process and Terms. No percentages or terms are stated.
- [ ] Review of drafted copy: service problems, "how we work" steps, FAQs, process and sector introductions were written from the brief and need a factual check
- [ ] Which clients and malls may be named, and what Avid did for each. The "From our portfolio" lists on service and sector pages group names by field and are an editorial assumption.
- [ ] Mall locations (only Sundhara, Pokhara, Narayanghat and Biratnagar are shown; "Pokhara" is inferred from the name Pokhara Trade Mall)
- [ ] Retail brand categories (fashion, food, lifestyle were assigned during the build)
- [ ] Budget bands on the contact form
- [ ] Case studies: challenge, approach, outcome
- [ ] Team names, roles and photos
- [ ] Client logo files, with permission
- [ ] Project photography (portfolio entries deliberately carry no stock photos)

Brand, language and legal
- [ ] Original vector logo. The triangles were measured from the supplied raster and the wordmark was outlined from macOS Optima, which matches it closely. The raster's near-black lettering is rendered in brand slate.
- [ ] **Native Nepali review** of every Nepali string (`// NEEDS NATIVE REVIEW`)
- [ ] **Legal review** of Privacy Policy, Terms and Cookie Policy, then remove the draft notice
- [ ] Verify the Nepal map outline against the Survey Department's official map. It includes Kalapani, Lipulekh and Limpiyadhura, and comes from a third-party package (see `scripts/data/`).

## Known limits

- Open Graph cards use English on both locales: the image renderer cannot shape Devanagari.
- Integrations were tested against local stand-ins. Test each once with the real accounts.
