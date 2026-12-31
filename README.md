# Oneness Alchemy — Complete Website & Brand Kit

Fast, accessible, zero-dependency static website for [onenessalchemy.in](https://www.onenessalchemy.in/) built through the 5-Stage Website Design Pipeline and enhanced with interactive conversion tools, downloadable brand/social assets, SEO articles, and self-hosted fonts.

## What's Included
- **16 Subpath-Safe Pages:**
  - `/` (`index.html`) — Homepage with Hero, Three Pillars, The Alchemy Path, **2-Min Pathway Self-Check Quiz**, Kusumaa's Story, 7 Service Cards, **Emotional Pattern Mirror Table**, Community Stories, **INR/USD Session Packages**, **Free Downloadable 7-Day Reset PDF Opt-In**, **6-Question Safety FAQ** (`FAQPage` JSON-LD), and Dual CTA
  - `/about-me/`, `/services/`, `/contact-me/`, `/blog/`, `/brand-kit/`
  - All 7 dedicated service pages (with an interactive **60-Second 4·4·6 Calm Breathwork Pacer** on `/mindfulness-coaching/` and `/trauma-recovery-healing/`)
  - 3 full long-form Indian-context SEO articles under `/blog/` with `Article` JSON-LD schema
- **Brand, Social & Download Assets:**
  - `assets/brand/` — 4 transparent SVGs (`badge`, `favicon`, `lockup`, `pastel-crest`) + `1200×630` WhatsApp/OpenGraph share card (`og-share-card.png`)
  - `assets/downloads/oneness-alchemy-7-day-reset-guide.pdf` — Printable 5-page branded workbook unlocked by the homepage guide form
  - `assets/social-kit/` — 6 circular `512×512` Instagram Highlight Covers + 3 `1080×1350` Carousel templates (all downloadable from `/brand-kit/`)
  - `assets/fonts/` — Self-hosted `Playfair Display` & `Jost` WOFF2 fonts (zero external font requests)
  - `assets/images/` — 9 WebP-optimized portraits & service visuals

## One-File Launch Configuration
Edit [`assets/js/site-config.js`](assets/js/site-config.js) to update:
1. `whatsappNumber` — Kusumaa's WhatsApp Business number (automatically updates every WhatsApp button sitewide)
2. `formEndpoint` / `web3formsAccessKey` — Optional free Formspree or Web3Forms endpoint to deliver contact & guide signups directly to email
3. `pricing` — Live INR (₹) and USD ($) session fees

## Running Locally
```bash
python3 -m http.server 8080
```
