# navez.tech — progress

Snapshot of where the website stands, the decisions behind it, and what is next.
Last updated: 2026-11-29. Lasting rules live in `CLAUDE.md`; this file is the running log.

## Current state

**Live** at https://navez.tech (English, site root) and https://navez.tech/id/ (Indonesian).
Repo: `github.com/inazrabuu/navez-tech` (branch `main`), deployed by Cloudflare Pages on every push.

| Area | Status |
|---|---|
| Site build | Hugo 0.170 + Tailwind v4. `npm run check` passes (build, Pagefind, htmltest). 55 EN + 51 ID pages. |
| Quality | Lighthouse mobile, live, after the motion work (2026-11-29): EN home Performance 98 (LCP 1.9 s), ID home 100 (LCP 1.3 s); Accessibility, Best Practices and SEO 100; CLS 0, TBT 0 ms. Own JS 33.8 KB gzipped (budget 50 KB), CSS ~18 KB. |
| Languages | English main; Indonesian under `/id/` with Indonesian slugs. All pages translated except privacy, terms, security (English-only, linked from ID pages). |
| CMS | Sveltia at `/admin/`, GitHub backend, OAuth via `sveltia-cms-auth.inazrabuu.workers.dev`. EN + ID locales. `/admin/*` behind Cloudflare Access (Cloudflare account login). |
| Forms / booking | HubSpot (portal 248027747, region na2): qualifier form on `/contact/` and "Send details" tab of `/book-a-call/`; Meetings calendar on `/book-a-call/`. |
| Search | Pagefind, separate EN and ID indexes; ⌘K palette works on production. |
| SEO / AEO | JSON-LD on all page types, hreflang EN↔ID, sitemap index (`/sitemap.xml` → `/en/` + `/id/`), `llms.txt` per language, AI crawlers allowed, per-page generated share images. Bing Webmaster verification in progress. |
| Analytics | Cloudflare Web Analytics (cookieless) is active via Pages. HubSpot tracking loads only after analytics consent. No GA4 / ad pixels yet. |
| Motion | CSS-first, no animation libraries: card lift + arrow nudges, button press, one-time count-up of metrics, page-to-page view transitions, easing mega menu/drawer/palette, smooth FAQ, header shadow on scroll, growing nav/footer underlines, process accent bars on scroll, HubSpot loading skeletons, interactive hero systems map with cursor light. All motion-safe; nothing hidden waiting for JS. Rules in CLAUDE.md §7. |

### Content

| Type | EN | ID | Notes |
|---|---|---|---|
| Services | 4 | 4 | Odoo/Accurate/Jurnal for ERP; Google Ads + Meta Ads on digital agency. |
| Use cases | 9 | 9 | E-commerce payment reconciliation is first and featured on home (one featured per service). |
| Case studies | 3 | 3 | Health lab ERP (featured on home), construction website + AI, hotel AI agents. All published with client-supplied metrics. |
| Insights | 3 | 3 | Author: Arman Rizal (founder). |
| Glossary | 6 | 6 | |
| Testimonials | 2 | (EN quotes on both) | Agus (Finance Director), Artur (VP Ops). Real quotes kept in original English. |
| Client logos | 6 | shared | SawitPRO, RCTI+, Indozone, Female Daily, SMART Lab, Hino. |
| Stats | 50 projects · 20 years combined · 4 disciplines · < 2 hrs WhatsApp reply | translated | |

Company details on the site: PT. Navez Karsa Labs, Jl. Kalibata Selatan 1A No. 14, Jakarta 12740. WhatsApp +62 818-1737-97. NIB hidden until provided.

## Decisions (and why)

| Date | Decision | Why |
|---|---|---|
| 2026-11-17 | Brand colours taken from the logo (#0A1630 ink, #2155FF brand), not the CLAUDE.md placeholders | Match the existing logo until a brand guide exists. |
| 2026-11-17 | CSP shipped Report-Only, with `'unsafe-eval'` for Alpine | CLAUDE.md asks for report-only first; Alpine's standard build needs eval. |
| 2026-11-19 | Desktop section padding tightened twice (≈48px sections) | Owner found the original spacing too airy. |
| 2026-11-19 | Full logo on mobile (no logomark) | Brand name must be readable. |
| 2026-11-19 | Case studies: suggested metrics only as drafts; published once the client's real numbers arrived | CLAUDE.md "real metrics only". |
| 2026-11-20 | Em dashes removed from all copy | Owner preference; rule now in CLAUDE.md. |
| 2026-11-20 | Result labels ≤ ~26 characters; four results sit in one row on desktop | Labels must fit one line in narrow cards (owner asked to shorten wording rather than wrap cards). |
| 2026-11-20 | Legal pages: UU PDP cross-border wording, retention periods supplied by owner | Owner-provided text; legal review still pending. |
| 2026-11-21 | First commit; push over SSH as `inazrabuu` | HTTPS credentials on this machine belong to another GitHub account. |
| 2026-11-21 | `Cross-Origin-Opener-Policy: same-origin-allow-popups` (not `same-origin`) | `same-origin` broke the Sveltia GitHub login popup (blank callback). |
| 2026-11-21 | Cloudflare Access on `/admin/*` (Cloudflare login; One-time PIN not offered on this account) | Real protection for the CMS page; GitHub login still required inside. |
| 2026-11-21 | Analytics: keep Cloudflare Web Analytics; add GA4 + Google tag + Meta Pixel only when paid ads start | Cookieless baseline with no consent friction; HubSpot already attributes leads. |
| 2026-11-21 | Social: LinkedIn now; reserve X/YouTube/Instagram/TikTok handles but don't link them until active | Empty profiles hurt credibility. |
| 2026-11-21 | Generated share image per page (Hugo `images.Text`) | LinkedIn previews were identical on every page. |
| 2026-11-22 | Arman Rizal is the author of all insights; generic "navez.tech team" author removed | Named expert is stronger for E-E-A-T and AI search. |
| 2026-11-24 | Indonesian version: whole site at once, legal pages English-only, Indonesian slugs | Home page pulls use cases/case studies/insights, so partial translation would leave empty sections. |
| 2026-11-25–27 | Indonesian tone: friendly, conversational, "Anda", no semicolons ("Ngobrol yuk", "Cara kerja kami", "satu partner", "Yuk, rancang sistem berikutnya bersama kami") | Owner feedback: first translation read too formal. |
| 2026-11-29 | Animation: no GSAP/Motion/Lenis; CSS-first micro-interactions and state transitions, ~0.6 KB JS total | GSAP alone would exceed the 50 KB JS budget and isn't open source; Lenis hurts scrolling on low-end Android and clashes with dialogs/embeds; fade-up reveals risk LCP. Like-for-like Lighthouse showed zero cost. |
| 2026-11-29 | Featured case study stays manually chosen (no rotation) | Owner prefers to switch it by hand (`featured` + `weight` in the CMS). |
| 2026-12-04 | Card visuals: insight cards always show an image (cover → first diagram in the article → generated share image), plus author, date and reading time; newest post featured wide on /insights/ page 1; case-study cards without a cover lead with the headline metric on a dark panel; use-case cards get a per-service colour strip and icon. No stock imagery | Owner found /insights/, /work/ and /use-cases/ bland and template-like. Diagrams and share images are shown whole (never cropped) so their text stays readable. |

## Next steps

### Owner (outside the code)
1. **Search consoles:** finish Bing verification (CNAME must be **DNS only**, not proxied), add Google Search Console (Domain property, DNS record), submit `https://navez.tech/sitemap.xml` in both.
2. **Cloudflare:** confirm *Block AI bots* is **off** (Security → Bots / AI Crawl Control).
3. **HubSpot form settings:** redirect after submit to `https://navez.tech/thank-you/`; default phone country +62; add company size + budget (IDR) fields; service dropdown = 4 services + "Not sure". Styling waits for the Starter plan.
4. **Google Business Profile:** finish with the description (no "navez.tech" domain text in the description), categories and services drafted in chat.
5. **Approvals:** client approval for the 3 case studies, the 2 testimonials and the 6 logos.
6. **Legal review** of privacy and terms (and confirm the cited regulation PP No. 33 Tahun 2026).
7. **Mailboxes:** confirm hello@, privacy@ and security@navez.tech exist and are monitored; renew `security.txt` Expires yearly.
8. **Native-speaker read** of the Indonesian copy (home, services, case studies first).

### Development
1. **Indonesian tone pass** across all ID pages to match the agreed conversational style (only headlines/CTAs changed so far).
2. **Indonesian HubSpot form** (separate form ID) and Indonesian thank-you redirect, when the owner creates one.
3. **CSP:** add a report endpoint, run the report-only week, then enforce.
4. **Paid ads readiness (when ads start):** "Marketing" consent category, Google Consent Mode v2, GA4 + Google Ads conversion tag + Meta Pixel; conversions = form submit (`/thank-you/`), meeting booked, WhatsApp click; update CSP and privacy policy.
5. **Content:** more insights (aim ≥ 3 per service pillar; CLAUDE.md asks every service page to link ≥ 3 posts), each with a LinkedIn post angle; cover photos for case studies (real, anonymised).
6. **Optional:** "Mitra teknologi B2B" → "Partner teknologi B2B" in the 6 remaining ID spots if the owner wants consistency; YouTube channel link in footer/schema once active.

### Remaining TODO(content) markers (hidden, nothing visible on the site)
About page story/team/photos, author credentials, internal client names on case studies, brand guide colours, announcement bar text, legal-review notes, mailbox confirmation, CSP report endpoint.

## Known caveats
- HubSpot form and calendar render in English on Indonesian pages; HubSpot redirects both languages to the English `/thank-you/`.
- Testimonials are shown in their original English on Indonesian pages (deliberate).
- `npm run dev` renders to memory; `public/` only updates on `npm run build` / `npm run check`. Stop old `hugo server` processes that write to `public/`.
- Local tooling: Hugo and htmltest live in `~/.local/bin` (add to PATH).
