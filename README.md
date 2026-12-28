# Oneness Alchemy — Local Website Copy & Upgraded Brand Kit

Complete local copy of [https://www.onenessalchemy.in/](https://www.onenessalchemy.in/) with all 14 live pages, local assets, production SVG brand kit, and research-backed conversion upgrades applied.

## Upgrades Applied
- **Production SVG Logo & Favicon Kit (`assets/brand/`):**
  - `oneness-alchemy-badge.svg` — Royal Amethyst & Champagne-Gold Lotus-Phoenix medallion (symmetry-fixed, bolder strokes for crisp `44px` navbar rendering)
  - `oneness-alchemy-favicon.svg` — Bold simplified phoenix + `✦` star favicon for `16px`/`32px` browser tabs
  - `oneness-alchemy-lockup.svg` — Stacked editorial lockup (`Oneness Alchemy` + `HEAL · ALIGN · MANIFEST`)
  - `oneness-alchemy-pastel-crest.svg` — Secondary pastel-orb + sage-lotus editorial crest
- **Sitewide Header & Branding Polish:** Updated navbar logo and SVG favicon across all 14 pages, added refined spacing between `Oneness` and italic *`Alchemy`*, and softened the literal `H.A.M` acronym on the homepage into **The Alchemy Path** (*Heal · Align · Manifest*).
- **Homepage Conversion & Trust Sections (`index.html`, `assets/css/oneness-upgrades.css`, `assets/js/oneness-upgrades.js`):**
  - **Emotional Pattern Mirror Table** — Container-query responsive table mapping childhood experiences → adult patterns → healing outcomes
  - **Free 7-Day Inner Child Reset Guide** — Accessible lead-magnet email capture card (`:user-invalid` + ARIA sync) featuring the pastel lotus-phoenix crest
  - **6-Question Safety, Confidentiality & Clarity FAQ** — Native `<details>`/`<summary>` accordion addressing first-session expectations, coaching vs. clinical therapy, confidentiality, session count, and NRI/international timezones
  - **Gentle WhatsApp Pre-Booking Comfort CTA** — Dual CTA beside *Book a Session with Kusumaa* plus unobtrusive floating WhatsApp pill on all main pages

## Before Publishing Live
1. Replace `91XXXXXXXXXX` in the HTML files with Kusumaa's actual WhatsApp Business number (with country code `91`).
2. Connect the `#oa-guide-form` lead magnet form in `index.html` to your email provider (e.g., Mailchimp, Brevo, or Kit/ConvertKit) to deliver the PDF guide automatically.

## Running Locally
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.
