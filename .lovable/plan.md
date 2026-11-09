# PITCO — Premium Arabic Corporate Website (frontend only)

Build the full RTL Arabic site from the brief: editorial, architectural, forest-green palette, real logo, real project data, demo-only quote flow. No backend.

## Pages
- `/` Homepage — cinematic hero, numbers strip (1997 / +150 / +28 / 4), about preview, 4 expertise pillars (asymmetric image cards), featured projects editorial grid, Why PITCO, clients name-tiles, deep-green CTA, footer.
- `/about` — story, 1997, official name, chairman Eng. Tarek Shams, confirmed-only timeline, metrics, related projects, CTA.
- `/services` + `/services/$slug` (4 slugs: contracting-finishing, swimming-pools, landscape-irrigation, agriculture-sports) — hero, intro, capabilities, related projects, CTA.
- `/projects` — intro, featured project, category filter (8 categories), text search, count, 3/2/1-column grid.
- `/projects/$slug` — hero, breadcrumbs, category/location/area (only when known, area labeled "مساحة وفق بيانات الشركة"), info, gallery + lightbox, scope placeholder, related projects, CTA.
- `/clients` — grouped typographic tiles (no fabricated logos or partnership claims).
- `/contact` — click-to-call, mailto, WhatsApp, address, Google Maps search link, demo contact form.
- `/request-quote` — 3-step form with progress, conditional company fields, validation (zod + react-hook-form), file attach UI, privacy consent, demo submit → `/thank-you`.
- `/thank-you` — logo, icon, exact demo disclaimer text, home / projects / WhatsApp buttons.
- Arabic 404.

## Shared
- Sticky header (transparent → solid on scroll), active states, mobile sheet menu, "اطلب عرض سعر" CTA.
- Footer multi-column, no platform branding.
- Floating WhatsApp button; mobile sticky call/quote bar.
- Restrained reveal animations honoring reduced-motion.

## Content integrity
- All 21 seed projects typed in a data file; no invented years, scopes, owners.
- Images: AI-generated illustrative architectural photos, each badged "صورة توضيحية".
- Logo: original PNG uploaded as a CDN asset, shown on light surfaces only; single `Logo` component for easy SVG swap.

## Design
- Fonts: IBM Plex Sans Arabic (body/headings) + Manrope (numbers/Latin), loaded via head links.
- Tokens in styles.css (oklch) for forest, green, deep, sage, off-white, charcoal, stone. Thin dividers, small radii, minimal shadows.

## Technical
- `<html lang="ar" dir="rtl">`; per-route head() metadata.
- `src/content/` (company, services, projects, clients) as CMS-ready typed data; `src/components/site/*` per the component list; `src/lib/quote-submit.ts` stub for future API.
- Framer Motion for subtle reveals; shadcn for form controls, dialog (lightbox), sheet.
- ~10 generated images (hero, 4 services, project categories) reused across projects.
