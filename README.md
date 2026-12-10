# Avid Partners website

Marketing site for Avid Partners, Kathmandu. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, `next-intl` (English and Nepali), Keystatic content editor, Gemini chat assistant. Design decisions are in [DESIGN_PLAN.md](DESIGN_PLAN.md).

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
| `npm run check:images` | Every photo used by the content exists and is described in both languages |
| `npm run maps` | Regenerate the network map SVGs and point positions |

## Deploying to Vercel

1. Import the repository. The framework preset (Next.js) needs no changes.
2. Add environment variables under Project Settings.
3. Set `SITE_URL` to the real domain.

Pages are statically generated, so **redeploy after changing an environment variable**.

## Editing content (CMS)

Run `npm run dev` and open **http://localhost:3000/keystatic**. Pages, services, sectors, portfolio, testimonials, legal text, photos, social links, map cities, chat knowledge and every heading and button can be added, edited or deleted there, in English and Nepali. Saving writes to `content/` and `public/uploads/`; commit and push to publish.

| To do this | Go to |
|---|---|
| Add a new page (and put it in the menu or footer) | Extra pages |
| Add or remove a service or sector | Services, Sectors |
| Add a client logo, photos and "What we did" | Portfolio (malls, F&B, brands) |
| Add a testimonial with a picture or video | Testimonials |
| Set Instagram, Facebook, LinkedIn, contact details, main photos | Contact, social links & photos |
| Teach the chat assistant | AI chat assistant |
| Change any heading, button or label | Headings, buttons & labels |

An empty Nepali box shows the English text.

### Editing on the live site

Without this setup the editor is switched off on a deployed site (it returns 404).

1. Set `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=SanchitCoder/avid` in `.env.local`, run `npm run dev` and open `/keystatic`. It walks you through creating a GitHub App and writes the `KEYSTATIC_*` values to your env file.
2. Add those values to Vercel, and add `https://YOUR-DOMAIN/api/keystatic/github/oauth/callback` as a callback URL in the GitHub App.
3. Each editor needs a free GitHub account with write access to the repository.

A save then becomes a commit, and Vercel republishes the site, usually within a few minutes.

## Environment variables

A missing value never produces a fake one. The feature hides or shows a fallback.

| Variable | Used for | When empty |
|---|---|---|
| `SITE_URL` | Canonicals, sitemap, hreflang, Open Graph | Vercel's production URL, else `localhost:3000` |
| `LEAD_WEBHOOK_URL` | The one webhook that receives every form and chat summary | Forms say the message was **not sent** |
| `LEAD_WEBHOOK_TOKEN` | Sent as `Authorization: Bearer …` | No header |
| `GEMINI_API_KEY` | AI chat assistant | No chat button |
| `CHAT_MODEL` | `gemini-3.5-flash-lite` (default) or another Gemini model such as `gemini-3.8-flash` | Default |
| `CHAT_DAILY_LIMIT` | Site-wide cap on chat replies per day | 500 |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO`, `KEYSTATIC_*` | Editing on the live site | Editor works locally only |
| `BOOKING_URL` | Optional Cal.com or Calendly calendar on Contact | No calendar |
| `MAP_EMBED_URL` | Google Maps "Embed a map" `src` | Static map of Nepal |
| `GA4_ID`, `HOTJAR_ID` | Analytics, only after consent | No analytics, no cookie banner |
| `CHAT_PROVIDER`, `CHAT_ID` | Crisp or Tidio live chat, only if the AI assistant is off | No chat |
| `SOCIAL_FEED_EMBED_URL` | Footer feed slot | Hidden |

`CONTACT_EMAIL`, `CONTACT_PHONE`, `WHATSAPP_NUMBER`, `OFFICE_STREET_ADDRESS`, `OFFICE_HOURS`, `VIDEO_URL` and `SOCIAL_*_URL` are optional fallbacks: values typed in the editor win. Integration settings are read in [src/config/site.ts](src/config/site.ts).

## AI chat assistant

Google Gemini answers in English or Nepali from the site's content plus the notes in the editor. Three minutes after the last message, or when the visitor leaves, a summary and transcript go to the webhook with `source: "chat"`. Visitors are told this in the chat window. Requests are sent with `store: false`.

**Set up:** create a key at https://aistudio.google.com/apikey and set `GEMINI_API_KEY`.

**Billing is required for the live site.** Google's [terms](https://ai.google.dev/gemini-api/terms) allow only paid use when an app is offered to people in the EEA, Switzerland or the UK, and on the free tier Google may use prompts and replies to improve its products. Paid use means the key's Google Cloud project has an active billing account. The free tier is fine for testing on your computer.

**Cost (estimate, not measured):** about US$0.02 to 0.03 per conversation on the default model. Limits: 20 messages per visitor per 10 minutes and `CHAT_DAILY_LIMIT` per day. The counters are per server instance, so also set a budget alert in Google Cloud.

## Email and WhatsApp alerts

The website sends everything to the n8n webhook; n8n sends the email and WhatsApp message. An importable workflow is in `n8n/avid-lead-notifications.json` (kept out of git because it holds personal contact details).

1. In n8n, deactivate the old workflow that uses this webhook address, then import the file.
2. **Email:** on "Email the team", add SMTP credentials (a Gmail app password works) and the sender address.
3. **WhatsApp:** create a WhatsApp Business Platform app in Meta, add a sender number, and get a *utility* template named `new_website_lead` (language `en`) approved with this body:
   `New {{1}} from {{2}} ({{3}}). {{4}}`
   Add the credentials and sender ID on "WhatsApp alert", then enable that step.
4. Activate the workflow and submit the website form once.

## Leads, CRM and automation

All forms send to **one webhook**, `LEAD_WEBHOOK_URL`. Use `source` to tell them apart: `consultation`, `contact`, `cta-band`, `popup` or `chat`. It is set in `.env.local`, which is not committed: **add the same variable in Vercel, then deploy.** Running the site locally with that file present sends real submissions to the webhook.

The forms post to a server action that validates with zod, drops honeypot hits, rate-limits (5 per 10 minutes per IP) and forwards this JSON:

```json
{
  "source": "consultation | contact | cta-band | popup",
  "locale": "en | ne",
  "page": "/contact",
  "submittedAt": "ISO 8601",
  "lead": { "name": "", "email": "", "phone": "", "company": "", "role": "", "country": "", "service": "", "budget": "", "message": "" }
}
```

"Book a consultation" sends `name`, `email`, `mobile`, `telephone` (optional), `country` and `message`.

`company`, `role`, `country` and `budget` are sent by the contact form only. Any non-2xx reply (or no reply within 8 s) shows the visitor an error and keeps what they typed.

- **n8n:** add a *Webhook* node (POST), use its production URL as `LEAD_WEBHOOK_URL`, check the bearer token with Header Auth, then connect a HubSpot, Zoho CRM or Salesforce node. Map `lead.email` to the contact's email.
- **Zapier:** *Webhooks by Zapier → Catch Hook*, then a CRM "Create or update contact" action.
- **Make:** *Webhooks → Custom webhook*, then the CRM module.
- **HubSpot directly:** HubSpot's Forms API expects its own payload shape, so put one of the tools above in between.
- **ERP / inventory / custom API:** out of scope. Branch from the same workflow.

The rate limiter is held in memory, so each serverless instance counts separately. For stronger protection add Vercel's firewall rules or a shared store.

## Analytics

GA4 and Hotjar load only after "Accept". Events: `cta_click`, `consultation_open`, `form_submit`, `booking_open`, `booking_scheduled`, `whatsapp_click`, `chat_open`, `search_open`. Add `data-track="cta_click" data-label="…"` to any new button. Reporting lives in GA4.

`booking_scheduled` relies on messages posted by the booking tool. Verify it with the real Calendly or Cal.com account; `booking_open` is recorded when the calendar is opened in a new tab.

## Checklist: what the client still needs to supply or approve

Contact and integrations
- [ ] Instagram, Facebook and LinkedIn links (the icons appear once added)
- [ ] Public contact email, phone, office address and hours
- [ ] WhatsApp number for the website button, if wanted
- [ ] n8n workflow imported, SMTP and WhatsApp set up, one test received
- [ ] `GEMINI_API_KEY` with billing enabled, and a budget alert in Google Cloud
- [ ] `LEAD_WEBHOOK_URL` in Vercel
- [ ] Live-site editing (GitHub App)
- [ ] Production domain (`SITE_URL`), GA4, Hotjar, map embed, video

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
- [ ] Client logos, photos and "What we did" for each portfolio entry
- [ ] Real testimonials with permission
- [ ] A review of the chat assistant's real answers in English and Nepali

Brand, language and legal
- [ ] Original vector logo. The triangles were measured from the supplied raster and the wordmark was outlined from macOS Optima, which matches it closely. The raster's near-black lettering is rendered in brand slate.
- [ ] **Native Nepali review** of every Nepali string (`// NEEDS NATIVE REVIEW`)
- [ ] **Legal review** of Privacy Policy, Terms and Cookie Policy, then remove the draft notice
- [ ] Verify the Nepal map outline against the Survey Department's official map. It includes Kalapani, Lipulekh and Limpiyadhura, and comes from a third-party package (see `scripts/data/`).

## Known limits

- Open Graph cards use English on both locales: the image renderer cannot shape Devanagari.
- Integrations, including the chat assistant, were tested against local stand-ins. No real model reply has been reviewed yet.
- The editor saves uploads into the repository, so keep videos small or use YouTube or Vimeo links.
