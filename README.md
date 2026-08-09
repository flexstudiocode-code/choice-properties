# Kochi Keys Realty — Sample Real Estate Agent Website

A complete, static, production-quality sample website for a Kochi real estate agent — **Anand Menon, Principal Broker, Kochi Keys Realty**. Built with pure HTML, CSS, and vanilla JavaScript. No frameworks, no build step, no npm, no API keys.

## Quick start

```bash
cd "C:\Users\DELL\Documents\Real Estate"
python -m http.server 8080
# open http://localhost:8080
```

## Rebranding for a client

Edit **`js/config.js`** — it is the single source of truth for every word on the site:

- Brand name, descriptor, logo, phone, email, address, map coordinates, social links
- Agent name, title, license number, bio, credentials, timeline, photo
- All listings (8), neighborhoods, services, process steps, testimonials, FAQs
- Filter/sort options, CTA copy, footer copy, per-page SEO titles/descriptions

SEO titles/descriptions accept `{brand}`, `{agent}` and `{phone}` tokens that resolve
to the values above — so changing `brand.name` or `contact.phoneDisplay` automatically
updates every `<title>`, meta tag and JSON-LD block. No other file needs editing.

The HTML files also contain baked-in default content (so the site is crawlable with JS disabled); `js/render.js` overwrites everything from the config on page load.

## Replacing the placeholder artwork

All imagery is local SVG placeholder art in `assets/img/`:

- `logo.svg`, `favicon.svg`, `hero-backdrop.svg`, `agent-portrait.svg`
- `property-1.svg` … `property-8.svg` (card shots) + `property-*-gallery-1..3.svg` (modal shots)
- `neighborhood-barton.svg`, `neighborhood-zilker.svg`, `neighborhood-tarrytown.svg`, `neighborhood-mueller.svg`

Swap in real JPG/PNG photos keeping the same file names and the site picks them up automatically.

## Features

- **Listings** — filter by status/type, price/beds/area selects, sort, deep-linkable (`?status=for-rent`, `?area=Kakkanad`, `?listing=…`), detail modal with gallery + viewing-request form
- **Contact** — validated form (mailto fallback, or set `contact.formEndpoint` to POST to Formspree etc.), OpenStreetMap embed (no API key), FAQ accordion
- **Home** — search bar, "Recently Sold" marquee, featured homes, animated stats, testimonials slider
- **Accessibility** — skip link, ARIA states, `prefers-reduced-motion` support, keyboard-friendly
- **SEO** — per-page meta/OG/Twitter tags, JSON-LD (`RealEstateAgent`, `ItemList`, `Person`, `FAQPage`), `robots.txt`, `sitemap.xml`

## Project map

| File | Role |
|---|---|
| `index.html` | Homepage |
| `listings.html` | Listings + filters + detail modal |
| `about.html` | Agent bio, stats, credentials, timeline |
| `contact.html` | Info, form, map, FAQ |
| `css/styles.css` | Design system (sand `#f7f4ee` / ink `#0e1512` / emerald `#0f5c46` / gold `#b8902f`; Fraunces + Manrope) |
| `js/config.js` | **Editable content — single source of truth** |
| `js/render.js` | Render engine (text, lists, SEO/JSON-LD, map) |
| `js/main.js` | Interactions (nav, filters, modal, forms, slider, counters) |

See `DESIGN.md` for the full design plan.
