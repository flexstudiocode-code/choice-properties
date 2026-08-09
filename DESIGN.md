# Kochi Keys Realty — Website Design Plan

A warm, editorial, fully responsive website for a boutique Kochi real estate brokerage, built as a lightweight static site (HTML + CSS + vanilla JS) for maximum speed, easy hosting anywhere, and strong SEO. **Every piece of content is driven by one editable file — `js/config.js` — the single source of truth.**

## 1. Design System

- **Direction** — "Quiet Luxury Editorial": a calm, high-end magazine feel. Deep green-charcoal surfaces, warm sand canvas, restrained gold accents, serif display type, slow deliberate motion.
- **Palette (light)** — Sand `#f7f4ee` (warm canvas), ink `#0e1512` (near-black text), emerald `#0f5c46 → #15805f` (primary brand), mint `#dcece4` (soft sections), gold `#b8902f → #d9b95c` (premium accent).
- **Palette (dark)** — Full dark theme under `[data-theme="dark"]`: deep green `#0f1512` canvas, `#1a2420` card surfaces, `#f0ede4` headings, gold-400 accents. Persisted via `localStorage` (`kk-theme`), defaults to `prefers-color-scheme`, with a FOUC-prevention init script in every `<head>`.
- **Typography** — *Fraunces* (serif) for headlines and *Manrope* (sans-serif) for body/UI, loaded with `preconnect` + `display=swap` for performance.
- **Aesthetics** — Generous whitespace, glassy sticky nav that solidifies on scroll, thin gold rules, serif italic accents, soft layered shadows, subtle reveal-on-scroll motion, stat counters, property cards with status chips. Editorial flourishes: Ken Burns hero pan with a gold cursor spotlight, staggered hero text reveal, pulsing gold ring on the featured listing, travelogue-style numbered neighborhood rows, and section-number watermarks.
- **Accessibility (WCAG)** — Skip-to-content link, semantic landmarks, `:focus-visible` gold outline, `aria-current`/`aria-label`/`aria-expanded`/`aria-pressed`, `prefers-reduced-motion` support (reveals, counters, Ken Burns, spotlight, and pulse all honor it), high-contrast text in both themes, keyboard-friendly menus, filter state announced via `aria-live`. Theme toggle is a real `<button>` with `aria-pressed`.

## 2. Structure

| File | Purpose |
|---|---|
| `index.html` | Homepage — hero + search, marquee, featured bento, about preview, services, neighborhoods, process, testimonials slider, CTA |
| `listings.html` | Full listings — filter bar, sort, grid, no-results, listing detail modal (gallery / specs / features / agent / viewing form) |
| `about.html` | Agent story, animated stats, credentials, milestone timeline, services recap, testimonials |
| `contact.html` | Info cards, validated form, OpenStreetMap embed, FAQ accordion |
| `css/styles.css` | Design system + components (numbered sections 1–32, incl. dark-theme token overrides) |
| `js/config.js` | **Single source of truth — edit this file to rebrand the site for a client** |
| `js/render.js` | `data-render` engine: text, lists, SEO/OG/JSON-LD injection, map URL |
| `js/main.js` | Nav, reveal, counters, slider, filters/sort/deep-links, modal, accordion, forms |
| `assets/img/*.svg` | Lightweight vector art — logo, favicon, hero, portrait, 32 property shots, 4 neighborhoods |
| `robots.txt` / `sitemap.xml` | Crawl guidance + search index |

## 3. Page-by-Page

- **Home** — Dark editorial hero with Ken Burns pan + gold cursor spotlight and staggered serif headline, search bar (Buy/Rent/Sold → deep-links to filtered listings), "Recently Sold" marquee; featured bento grid (3 homes, first with pulsing status chip); about preview with animated stats; 5 service cards; **travelogue neighborhood rows** (numbered 01–04, area deep-links); 4-step process; testimonials slider (6) on a dark green gradient band; CTA banner.
- **Listings** — Status/type filter chips + price/beds/area selects + sort; all 8 properties with status chips (`For Sale` / `For Rent` / `Sold`); deep links `?status= ?area= ?price= ?listing=`; detail modal with 3-shot gallery, specs, features, agent block, validated viewing form.
- **About** — Portrait with `₹350 Cr` badge, 3-paragraph bio, license/experience/languages strip, stats band, 6 credentials, 6-milestone timeline, services recap, testimonials.
- **Contact** — 4 info cards (call/email/visit/hours), validated concierge contact form (mailto fallback or `formEndpoint`) with a confidentiality note ("never sold, never shared"), OpenStreetMap iframe (no API key), 7-question FAQ accordion.

## 4. Performance & SEO

- Local SVG imagery (near-zero payload), lazy-loaded images, no external images.
- Single CSS file; vanilla JS only (no framework, no build step, no CDN libs — only Google Fonts).
- Semantic HTML, unique titles/descriptions/keywords per page, Open Graph + Twitter tags, JSON-LD (`RealEstateAgent` / `ItemList` / `Person` / `FAQPage`) rebuilt from config, `robots.txt`, `sitemap.xml`.
- SEO duality: every HTML file ships baked-in content identical to the config defaults, then `render.js` overwrites it from `js/config.js` on load — so the site is crawlable even before JS runs and fully rebrandable with one file edit.
- Mobile-first responsive grids; fluid type via `clamp()`.

## 5. Improvements added beyond the brief

- Single-config rebranding workflow (one file drives the whole site).
- `{{accent}}…{{/accent}}` gradient-highlight token for hero headlines.
- Property detail modal with gallery + viewing request form.
- Deep-linkable filters for shareable listing searches.
- K-RERA-compliant license disclosure, registration number, and sample-template disclaimer in the footer.
- **"Quiet Luxury Editorial" upgrade** — Ken Burns hero pan, gold cursor spotlight, staggered hero text reveal, pulsing featured-chip ring, travelogue neighborhood rows, editorial section-number watermarks, dark green testimonials band.
- **Full dark theme** — `[data-theme="dark"]` token overrides across every page, `localStorage` persistence with system-preference default, FOUC-prevention head script, and a ~300ms cross-fade when toggling.

## 6. Running locally

```bash
cd "C:\Users\DELL\Documents\Real Estate"
# serve the folder, e.g.
python -m http.server 8080
# then open http://localhost:8080
```
