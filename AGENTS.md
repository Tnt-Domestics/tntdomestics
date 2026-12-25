# Project rules

- Chatbot: use the AI Gateway SDK server-side, verify each visitor's bearer token, and scope saved history to that visitor; only server code writes replies. Why: one private saved conversation must never expose another visitor's messages.

- Framework: TanStack Start (file routes in `src/routes/`, root shell and site-wide head tags in `src/routes/__root.tsx`). Why: migrated from Vite + React Router for SSR and per-page SEO metadata.
- Each page route sets its own `head()` title/description; site-wide tags (Google tag GTM-PJNS78KT, fonts) live in `__root.tsx`. Why: index.html no longer exists.
- Theme tokens and custom utilities live in `src/styles.css` (Tailwind v4, no tailwind.config). Why: Tailwind v4 is CSS-first.
- Web fonts load via `<link>` in `__root.tsx` head, never CSS `@import url(...)`. Why: the build resolves @import from the filesystem only.
- Every page uses `pageHead(path, title, description)` from `src/lib/seo.ts` for title, description, canonical, og:* and twitter tags. Why: one consistent pattern; canonicals point at https://tntdomestics.com.
- Router uses `trailingSlash: "always"`; canonical paths and `<Link to>` values end in "/". Why: canonicals must match the URL that is actually served (slashless paths redirect).
- FAQ copy lives in `src/content/faqs.tsx` (service-area pages keep theirs inline) and renders through `FaqSection`; FAQPage JSON-LD uses the exact displayed arrays in each leaf pageHead graph. Why: keep server-rendered answers aligned with visible FAQs.
- Service-area market pages are written individually, never one template with the city swapped. Why: avoids doorway-page penalties.
- Booking: all quote CTAs link to `/book/` (label "Schedule a Consultation" in the header and on residential + 4 location pages via ctaLabel, "Request a Quote" elsewhere; city has no default) (`?service=` from service pages); the form posts via the `submitBooking` server fn, which saves a backup row in `booking_requests` then forwards JSON to the `CRM_WEBHOOK_URL` secret server-side and emails the `new-booking` template to management (VITE_ prefix is reserved for secrets). Why: keeps the hook URL out of the browser and avoids CORS with Zapier/Make/GoHighLevel.

- Consultation fields are validated client- and server-side and preserved in the existing JSON backup, CRM payload, and management alert; street address is optional. Why: new consultation details must survive the existing delivery flow without separate storage.

- Public sitemap paths derive from the router with required staticData.sitemap decisions; sitemapLastmod records only a fixed, significant page-content update date. Why: new routes stay explicit and sitemap generation never fabricates freshness.
- Per-page pageHead emits one structured-data graph through the browser-safe structured-data helper; linked FAQ answers use text-bearing React elements. Why: identical FAQ text can be read during SSR without rendering a second tree.
- Homepage background and sharing thumbnail are configured independently; sharing tags use an absolute public-domain CDN URL and a 1200×630 rendition. Why: changing the homepage background must preserve the separately selected thumbnail.
- Trailing-slash redirects are made permanent (301) in `src/server.ts`, and retired page addresses redirect with `statusCode: 301` in their route's `beforeLoad`. Why: temporary redirects made Google index the slashless address instead of the canonical one.
- Visitor consent is read and written only through `src/lib/consent.ts`; the Consent Mode defaults (`src/lib/consent-defaults.js`) stay the first `head().scripts` entry in `__root.tsx` and every tag after it loads with `defer`, never `async`. Why: tags must see the consent defaults before they run.
- `text-primary` is for light surfaces and `text-primary-bright` for dark ones; every page's `<main>` carries `id="main-content"` for the Header skip link. Why: keeps WCAG AA contrast and keyboard navigation intact.
