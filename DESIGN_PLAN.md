# Avid Partners: design plan

## 0. Note on the skills

| Skill | How it was used |
|---|---|
| `frontend-design` | Sets the aesthetic: one committed direction, characterful type, asymmetry, few but strong motion moments. |
| `web-design` | Sets hierarchy, grid, 44 px touch targets, no hover-only content, two type families per script. |
| `animation-libraries` | **The file is an empty stub** (only an output-format template, no library or motion guidance). Motion decisions below follow `frontend-design` and the `motion-design` easing and duration tokens instead. |

## 1. Aesthetic direction

**"The survey drawing."** An annual report from a firm that builds things: warm paper white, deep slate, one amber signal, hairline rules, numbered sections and very large humanist headlines. The logo's nine triangles become a 60° survey lattice, the clip shape for hero imagery, and the geometry of the network map. Layouts are asymmetric on a 12-column grid: a narrow index column carries numbers and labels, a wide column carries the argument. The one thing a visitor should remember is the map zooming out from ten Nepali cities to five global hubs.

## 2. Typography

| Role | Latin | Devanagari |
|---|---|---|
| Display | **Ysabeau** (Garamond skeleton drawn as a sans; closest open face to the logo's Optima character) | **Tiro Devanagari Hindi** |
| Body and UI | **Mukta** (humanist, legible at small sizes, one family for both scripts) | **Mukta** |

Headlines are the main design element: fluid `clamp()` sizes up to ~7.25 rem, regular weight, tight leading. Only three Latin font files are preloaded (Ysabeau 400, Mukta 400 and 600). Labels are Mukta, uppercase, tracked (never tracked in Devanagari).

## 3. Colour rules

| Token | Value | Use |
|---|---|---|
| `amber` | `#ffab01` | CTA fills, the triangle motif, map lines on slate, text on slate only. 5–10 % of a screen, except the one amber CTA band. |
| `amber-deep` | `#e89a00` | Hover state of amber fills. |
| `slate` | `#1e293b` | Primary text, dark sections, footer. |
| `slate-ink` | `#131c2b` | Deepest shade, footer base. |
| `slate-700 / 600` | `#334155` / `#475569` | Secondary text on light. |
| `slate-300` | `#cbd5e1` | Body text on slate. |
| `paper` | `#f8f5ee` | Warm off-white surface. |
| `white` | `#ffffff` | Primary background. |

- Amber is never text on white or paper.
- No new hues, no cross-hue gradients.
- Focus ring: slate on light, amber on slate, slate on amber.
- The logo wordmark is near-black in the supplied raster; it is rendered in `slate` (light tone) and white (dark tone) to stay inside the brief's palette.

## 4. Motion principles

1. Native scrolling. No smooth-scroll library.
2. CSS transitions plus a small `IntersectionObserver` hook. No animation library: nothing here needs one, and the bundle stays lean.
3. Only `transform` and `opacity` move.
4. Three signature moments: hero headline reveal with the nine triangles assembling; the network map drawing out from Kathmandu on scroll, then zooming out to the world; image previews in the services index.
5. Everything else is quiet: 120–240 ms hovers, 250 ms page fade on client navigation only (never on first paint).
6. Easing: `cubic-bezier(.165,.84,.44,1)` for entrances, `cubic-bezier(.645,.045,.355,1)` for the map camera.
7. `prefers-reduced-motion`: final state shown immediately, marquee becomes a static grid.

## 5. Tagline (TODO: client approval)

1. **"Planned with rigour. Opened with you."** (in use)
2. "From first drawing to open doors."
3. "Global method. Local ground truth."

## 6. Page list

| Route (under `/en` and `/ne`) | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/services` | Services overview and capability index |
| `/services/[slug]` | management-consulting, strategic-planning, retail-planning-setups, hospitality-consulting-setups, global-local-expansion, large-business-setups |
| `/sectors/[slug]` | retail, residential, hospitality, publication, fmcg, healthcare |
| `/work` | Portfolio with filter tabs |
| `/contact` | Form, booking, map, WhatsApp, hours |
| `/privacy`, `/terms`, `/cookies` | Legal templates (TODO: legal review) |
| `404` | On-brand not found |

## 7. Image plan

All photos come from Unsplash or Pexels, are downloaded into `public/images/`, and are credited in `public/images/CREDITS.md`. One treatment for all: slightly lowered saturation and a warm slate multiply, applied in CSS.

| File | Section | Brief |
|---|---|---|
| `hero` | Home hero | Dense, colourful Kathmandu commercial buildings from above. A dusk panorama was tried first but read as flat colour through the nine triangles |
| `about` | About hero | Himalaya or Kathmandu valley with the city |
| `svc-management` | Management Consulting | Real working session around a table |
| `svc-strategy` | Strategic Planning | Plans or drawings on a table, hands working |
| `svc-retail` | Retail Planning & Setups | Shop interior or storefront fit-out |
| `svc-hospitality` | Hospitality | Restaurant interior ready for service |
| `svc-expansion` | Global & Local Expansion | New York skyline (a hub city) |
| `svc-large` | Large Business Setups | Large building under construction, cranes |
| `sec-retail` | Retail sector | Mall atrium |
| `sec-residential` | Residential | Modern apartment building |
| `sec-hospitality` | Hospitality | Hotel lobby |
| `sec-publication` | Publication | Printing press |
| `sec-fmcg` | FMCG | Warehouse or supermarket shelves |
| `sec-healthcare` | Healthcare | Hospital corridor or architecture, no patients |
| `net-helsinki` | Global expansion detail | Helsinki skyline |
| `net-delhi` | Global expansion detail | Delhi cityscape or landmark architecture |
| `contact` | Contact | Kathmandu rooftops and temple roofs |
| `work` | Work page, video poster | Kathmandu valley with the mountains behind |

**Portfolio cards carry no photographs.** A stock image on a "Civil Mall" card would present another building as the client's project. Cards are typographic plates until the client supplies real photography.

## 8. Network map data

- Nepal: the post-2020 official outline (including Kalapani, Lipulekh and Limpiyadhura), coordinates taken as plain data from the MIT-licensed `nepali-geo-pro-max` package. It is a third-party file, so verify it against the Survey Department map before launch.
- World: Natural Earth land via `world-atlas`, sampled onto a 60° lattice and drawn as small triangles, with no political borders.

## 9. Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, `next-intl`, `zod`, `fuse.js` (loaded when search opens), `d3-geo` and `world-atlas` at build-script time only (maps are pre-projected into static SVG paths).

## 10. Changes after client review

- All content, photos and wording moved into a Keystatic CMS (`/keystatic`), with extra pages and testimonials.
- "Book a consultation" is a six-field form: name, email, mobile, telephone (optional), country, message.
- AI chat assistant in English and Nepali, with summaries sent to the lead webhook.
- The logo always sits on white: the footer, menu header, pop-ups, social cards and favicon changed from slate.
- Global hubs grew from five to ten.
