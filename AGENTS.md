<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## PITCO site
- Typed files under `src/content/` are CMS fallbacks; `site_content` stores validated drafts and published bilingual overrides, loaded by the root query provider. Public reads project only published columns; staff saves use authenticated server functions and optimistic timestamps.
- The quote form submits through `src/lib/quote-submit.ts` → `submitQuoteRequest` server fn (saves + AI-scores); the contact form saves to `public.contact_messages` via `submitContactMessage` (shown in the admin "رسائل التواصل" tab). Admin access is role-based via `public.user_roles` (owner/admin); the first account to sign up becomes owner.
- Logo renders via the `Logo` component only, so an official SVG can replace the PNG in one place.
- Logo intro (`LogoIntro`) is a mask reveal of the real raster logo plus a FLIP onto `[data-header-logo]`, gated by a pre-hydration sessionStorage script; no vector logo exists, so never fake SVG paths.
- i18n: pages live under the optional `src/routes/{-$lang}/` segment (Arabic unprefixed, English `/en`); UI strings come from `src/i18n/messages/*` via `useT()`/`getT()` and bilingual content via `useContent()`, and internal links use `LLink` — one implementation per page, no duplicated routes.
- AI calls run only in server-only `src/lib/ai/*.server.ts` modules behind `createServerFn` wrappers; shared scoring settings live in `src/lib/lead-scoring.ts` — keeps the AI key off the browser.
- Admin access log (`public.admin_access_log`) is append-only, owner-readable, written only server-side via `src/lib/access-log.server.ts` (dynamically imported inside handlers) — so admins can't forge or erase entries.
- Visitor AI assistant streams via the `/api/chat` server route → `src/lib/ai/assistant.server.ts`; its facts combine typed fallback content and validated published CMS content only, never drafts, so it reflects published company data. No chat history is stored.
- Hidden admin entry is the Ctrl/⌘+Shift+A shortcut in `__root.tsx`; there is intentionally no visible admin link on public pages.
- Homepage work photography is curated separately in `src/content/photography.ts` with responsive asset pointers and bilingual factual captions; unverified images never acquire project names or project-detail links.
- Work-stage comparisons use client-supplied corresponding views grouped by visible discipline; the shared viewer automatically advances across every pair and respects reduced motion, without assigning unverified project names or provenance.
- The homepage opening uses four typed rotating specialty panels with client photographs and licensed discipline imagery; keep image provenance in content and never attribute external imagery to a company project.
- Public site-settings reads are scoped to the published company contact record (`id = 1`) and explicit contact-column grants for anonymous visitors; never store private data there, since the site's contact buttons read it publicly.

- Admin media uses a private `site-media` bucket; `/api/public/media/$file` serves only files referenced by published content, verified before any privileged storage read.
- Traffic totals record approximate page views without identifiers; never label them unique visitors or synthesize historical statistics.
- Public social-link clicks call the injected Lovable event tracker directly in each existing click handler, with platform and placement only; this keeps counts queryable without collecting destination URLs or counting admin previews.
- Meta Pixel accepts only numeric IDs, sends page views without matching data, and loads only through the `src/lib/consent.ts` gate (region, opt-out, Global Privacy Control) — no raw tracking scripts are stored or executed.
- The homepage opening film is self-hosted as two CDN asset pointers (720p/480p) chosen in `src/lib/cinematic-video.ts`; it carries its own logo and caption, so wide screens hide the site text during playback and upright screens show the film uncropped above it — keeps the baked-in caption readable.
